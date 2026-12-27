import { type Components } from "../../../../components/Documentation"

export const PythonHigherOrderFunctions: Components[] = [
    {
        title: "Python Higher-Order Functions",
        definitions: [
            "A higher-order function is a function that takes one or more functions as arguments, returns a function, or both. This concept leverages the first-class nature of functions in Python.",
            "In Python, functions are objects. A higher-order function is a function that operates on other functions, either by accepting them as parameters or by returning them as results. This enables powerful abstractions like map, filter, reduce, decorators, and function factories.",
            "Think of a higher-order function as a manager that can direct other workers (functions). It can pass tasks to them, receive results, and even create new specialized workers. It's a function that deals with other functions."
        ],
        lists: [
            {
                title: "Functions as First-Class Objects and Passing Functions as Arguments",
                definitions: [
                    "First-class functions are functions that can be treated like any other object: assigned to variables, passed as arguments to other functions, returned from functions, and stored in data structures.",
                    "In Python, every function is an object of type 'function'. It has attributes like __name__ and __doc__, and can be referenced by its name without parentheses to refer to the function object rather than calling it. Passing a function as an argument means providing that function object to another function, which can then call it using the argument name.",
                    "Imagine you have a tool that can perform an action. You can hand that tool to someone else (pass it as an argument), and they can use it. You can also store it in a toolbox (assign to a variable) or even make a new tool based on it."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Assigning a function to a variable and using it",
                                    code: `def greet(name):
    return f"Hello, {name}!"

# Assign function object to variable
say_hello = greet
print(say_hello("Alice"))  # Hello, Alice!`,
                                    explanations: [
                                        "greet is defined normally.",
                                        "say_hello = greet assigns the function object to say_hello; no parentheses, so no call.",
                                        "say_hello('Alice') calls the function through the new name."
                                    ]
                                },
                                {
                                    description: "Passing a function as an argument to another function",
                                    code: `def add(a, b):
    return a + b

def multiply(a, b):
    return a * b

def apply(func, x, y):
    """Call func with x and y as arguments."""
    return func(x, y)

print(apply(add, 3, 4))       # 7
print(apply(multiply, 3, 4))  # 12`,
                                    explanations: [
                                        "apply is a higher-order function: its first parameter func is expected to be a function.",
                                        "It calls func(x, y) and returns the result.",
                                        "We pass the function objects add and multiply (without calling them)."
                                    ]
                                },
                                {
                                    description: "Using a function as a key for sorting",
                                    code: `words = ["apple", "banana", "cherry", "date"]
# Sort by length
sorted_words = sorted(words, key=len)
print(sorted_words)  # ['date', 'apple', 'banana', 'cherry']`,
                                    explanations: [
                                        "sorted accepts a key function that extracts a comparison key from each element.",
                                        "len is passed as the key function (no parentheses).",
                                        "It sorts by the length of each word."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using a function argument to customize filtering",
                                codeExamples: [
                                    {
                                        description: "Filter a list based on a predicate function",
                                        code: `def is_even(n):
    return n % 2 == 0

def is_positive(n):
    return n > 0

def filter_list(numbers, predicate):
    result = []
    for n in numbers:
        if predicate(n):
            result.append(n)
    return result

nums = [-3, -2, 0, 1, 2, 3]
print(filter_list(nums, is_even))    # [-2, 0, 2]
print(filter_list(nums, is_positive)) # [1, 2, 3]`,
                                        explanations: [
                                            "filter_list is a higher-order function that takes a list and a predicate function.",
                                            "It iterates over numbers, calls predicate(n) to decide inclusion.",
                                            "Different predicates produce different results.",
                                            "This demonstrates passing functions as arguments for customizable behavior."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `[-2, 0, 2]
[1, 2, 3]`,
                                    explanations: [
                                        "is_even returns True for -2, 0, 2, so those are kept.",
                                        "is_positive returns True for 1, 2, 3, so those are kept."
                                    ]
                                },
                                explanations: [
                                    "This pattern is similar to the built-in filter function but is explicit.",
                                    "It shows how higher-order functions promote code reuse."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Sorting a list of objects by a specific attribute using a key function.",
                            "Providing a comparison function to a priority queue or heap.",
                            "Registering callbacks in GUI frameworks (e.g., button click handlers).",
                            "Passing a test function to a unit testing framework.",
                            "Customizing the behavior of a data processing pipeline."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Passing the result of a function call instead of the function object",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def greet(name):
    return f"Hello, {name}!"

def call_twice(func):
    func()
    func()

call_twice(greet("Alice"))  # TypeError: 'str' object is not callable`,
                                        explanations: [
                                            "greet('Alice') is called immediately, returning a string 'Hello, Alice!'.",
                                            "That string is passed to call_twice, which tries to call it as a function, causing TypeError.",
                                            "The intention was to pass the function object greet."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def greet():
    print("Hello!")

def call_twice(func):
    func()
    func()

call_twice(greet)  # prints Hello! twice`,
                                        explanations: [
                                            "Pass greet (no parentheses) to pass the function object.",
                                            "call_twice then calls greet() twice."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always omit parentheses when passing a function as an argument.",
                                    "If the function needs arguments, consider using a lambda or functools.partial."
                                ]
                            },
                            {
                                description: "Forgetting to call the function parameter inside the higher-order function",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def apply(func, x):
    return func  # returns function object, not calling it

result = apply(len, "hello")
print(result)  # <built-in function len>`,
                                        explanations: [
                                            "The apply function returns the function object func instead of calling it with x.",
                                            "The result is the function itself, not the computed value."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def apply(func, x):
    return func(x)

result = apply(len, "hello")
print(result)  # 5`,
                                        explanations: [
                                            "Call func(x) to invoke the function and return its result."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Inside the higher-order function, remember to call the function parameter.",
                                    "Use parentheses and pass appropriate arguments."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Function definitions - https://docs.python.org/3/reference/compound_stmts.html#function-definitions",
                            "Python Official Documentation - Data model (Callable types) - https://docs.python.org/3/reference/datamodel.html#callable-types",
                            "Real Python - First-Class Functions in Python - https://realpython.com/python-first-class-functions/"
                        ]
                    }
                ]
            },
            {
                title: "Returning Functions (Closures and Function Factories)",
                definitions: [
                    "A function factory is a function that returns a new function. The returned function often captures variables from the factory's scope, forming a closure.",
                    "In Python, a closure is created when a nested function references a variable from its enclosing function and that nested function is returned. The returned function retains access to those variables (free variables) even after the enclosing function has finished execution. This enables the creation of functions with preset behavior or state.",
                    "Think of a function factory as a machine that creates customized tools. You give it some settings, and it produces a new tool that remembers those settings. Each tool you create is independent and can be used later."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic function factory: make_multiplier",
                                    code: `def make_multiplier(factor):
    def multiplier(x):
        return x * factor
    return multiplier

double = make_multiplier(2)
triple = make_multiplier(3)

print(double(10))  # 20
print(triple(10))  # 30`,
                                    explanations: [
                                        "make_multiplier defines an inner function multiplier that uses factor.",
                                        "It returns multiplier, creating a closure.",
                                        "double and triple are two different closures with their own factor values.",
                                        "When called, they multiply their argument by their captured factor."
                                    ]
                                },
                                {
                                    description: "Closure with state using nonlocal",
                                    code: `def make_counter():
    count = 0
    def counter():
        nonlocal count
        count += 1
        return count
    return counter

c1 = make_counter()
c2 = make_counter()
print(c1())  # 1
print(c1())  # 2
print(c2())  # 1`,
                                    explanations: [
                                        "make_counter returns a counter function that increments and returns its internal count.",
                                        "nonlocal count allows the inner function to modify the outer function's count variable.",
                                        "Each call to make_counter creates a new independent counter."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Creating a greeting function with a preset greeting",
                                codeExamples: [
                                    {
                                        description: "Function factory for greetings",
                                        code: `def make_greeter(greeting):
    def greeter(name):
        return f"{greeting}, {name}!"
    return greeter

hello_greeter = make_greeter("Hello")
hi_greeter = make_greeter("Hi")

print(hello_greeter("Alice"))  # Hello, Alice!
print(hi_greeter("Bob"))       # Hi, Bob!`,
                                        explanations: [
                                            "make_greeter takes a greeting string and returns a greeter function that combines it with a name.",
                                            "The greeting is captured in the closure.",
                                            "Different greeters can be created with different greetings."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Hello, Alice!
Hi, Bob!`,
                                    explanations: [
                                        "hello_greeter remembers 'Hello' and hi_greeter remembers 'Hi'.",
                                        "Each is called with a name to produce the full message."
                                    ]
                                },
                                explanations: [
                                    "This pattern is useful when you need to configure a function with a fixed parameter."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Creating functions that multiply numbers by a fixed factor for unit conversions.",
                            "Implementing a caching function that stores a private dictionary.",
                            "Building decorators that need to remember the original function and arguments.",
                            "Generating callback functions for GUI events that need access to loop indices or other context.",
                            "Writing function factories for configuration-dependent behaviors, such as logging with different levels."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Modifying a free variable without nonlocal",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def make_accumulator():
    total = 0
    def add(x):
        total += x  # tries to modify free variable
        return total
    return add

acc = make_accumulator()
print(acc(5))  # UnboundLocalError`,
                                        explanations: [
                                            "total += x is equivalent to total = total + x, which assigns to total.",
                                            "Since total is assigned inside add, Python treats it as local to add.",
                                            "Reading total before assignment raises UnboundLocalError."
                                        ]
                                    },
                                    {
                                        description: "Correct using nonlocal",
                                        code: `def make_accumulator():
    total = 0
    def add(x):
        nonlocal total
        total += x
        return total
    return add

acc = make_accumulator()
print(acc(5))  # 5
print(acc(3))  # 8`,
                                        explanations: [
                                            "nonlocal total declares that total refers to the enclosing scope's variable.",
                                            "Now total += x correctly modifies the outer variable."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Use nonlocal when you need to reassign a free variable inside a closure.",
                                    "If only mutating (like list.append), no nonlocal needed."
                                ]
                            },
                            {
                                description: "Loop variable capture pitfall",
                                codeExamples: [
                                    {
                                        description: "Incorrect: closures created in a loop capture the loop variable",
                                        code: `def make_functions():
    funcs = []
    for i in range(3):
        def f():
            return i
        funcs.append(f)
    return funcs

funcs = make_functions()
print([f() for f in funcs])  # [2, 2, 2] instead of [0,1,2]`,
                                        explanations: [
                                            "The variable i is shared across all closures because it is the same variable in the enclosing scope.",
                                            "By the time the closures are called, the loop has finished and i is 2.",
                                            "All closures see the final value."
                                        ]
                                    },
                                    {
                                        description: "Correct: bind the value as a default argument",
                                        code: `def make_functions_fixed():
    funcs = []
    for i in range(3):
        def f(i=i):
            return i
        funcs.append(f)
    return funcs

funcs = make_functions_fixed()
print([f() for f in funcs])  # [0, 1, 2]`,
                                        explanations: [
                                            "Using i=i as a default parameter captures the current value of i at definition time.",
                                            "Each closure has its own independent default value."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Closures capture variables by reference, not by value.",
                                    "In loops, use default arguments or a factory function to capture the current value."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Function definitions - https://docs.python.org/3/reference/compound_stmts.html#function-definitions",
                            "Python Official Documentation - Data model (Callable types) - https://docs.python.org/3/reference/datamodel.html#callable-types",
                            "Real Python - Python Closures - https://realpython.com/python-closure/"
                        ]
                    }
                ]
            },
            {
                title: "Built-in Higher-Order Functions: map, filter, reduce",
                definitions: [
                    "map, filter, and reduce are classic higher-order functions that apply a function to elements of an iterable. map transforms each element, filter selects elements based on a predicate, and reduce aggregates elements into a single value.",
                    "map(func, iterable) returns an iterator that yields func(item) for each item in iterable. filter(func, iterable) returns an iterator that yields items for which func(item) is True. reduce(func, iterable[, initial]) (from functools) applies func cumulatively to the items, from left to right, reducing the iterable to a single value.",
                    "Imagine a conveyor belt of items. map applies a sticker to each item, filter removes items that don't meet a condition, and reduce combines all items into one final product (like adding numbers)."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Using map to square numbers",
                                    code: `nums = [1, 2, 3, 4]
squared = map(lambda x: x**2, nums)
print(list(squared))  # [1, 4, 9, 16]`,
                                    explanations: [
                                        "map takes a lambda function and the list nums.",
                                        "It returns an iterator that yields the square of each number.",
                                        "list() is used to materialize the iterator for printing."
                                    ]
                                },
                                {
                                    description: "Using filter to keep even numbers",
                                    code: `nums = [1, 2, 3, 4, 5, 6]
evens = filter(lambda x: x % 2 == 0, nums)
print(list(evens))  # [2, 4, 6]`,
                                    explanations: [
                                        "filter applies the lambda to each element and keeps those where the lambda returns True.",
                                        "Again, returns an iterator."
                                    ]
                                },
                                {
                                    description: "Using reduce to sum numbers",
                                    code: `from functools import reduce
nums = [1, 2, 3, 4]
total = reduce(lambda a, b: a + b, nums)
print(total)  # 10`,
                                    explanations: [
                                        "reduce applies the lambda cumulatively: (((1+2)+3)+4) = 10.",
                                        "The first argument is the accumulated value, the second is the next item."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Combining map and filter to process a list of strings",
                                codeExamples: [
                                    {
                                        description: "Convert strings to integers and keep even numbers",
                                        code: `str_nums = ["1", "2", "3", "4", "5"]
# First map to int, then filter even
even_ints = filter(lambda x: x % 2 == 0, map(int, str_nums))
print(list(even_ints))  # [2, 4]`,
                                        explanations: [
                                            "map(int, str_nums) converts each string to an integer.",
                                            "filter then keeps only even numbers.",
                                            "The operations are lazy; only when list() is called are they evaluated.",
                                            "This demonstrates composition of higher-order functions."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `[2, 4]`,
                                    explanations: [
                                        "The integers 1,2,3,4,5 are processed; filter keeps 2 and 4."
                                    ]
                                },
                                explanations: [
                                    "Chaining map and filter is a common functional pattern.",
                                    "It avoids intermediate lists, saving memory."
                                ]
                            },
                            {
                                description: "Using reduce to compute factorial",
                                codeExamples: [
                                    {
                                        description: "Factorial via reduce",
                                        code: `from functools import reduce
n = 5
factorial = reduce(lambda a, b: a * b, range(1, n+1))
print(factorial)  # 120`,
                                        explanations: [
                                            "range(1, n+1) produces 1,2,3,4,5.",
                                            "reduce multiplies them cumulatively: 1*2=2, 2*3=6, 6*4=24, 24*5=120."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `120`,
                                    explanations: [
                                        "The product of numbers 1 through 5 is 120."
                                    ]
                                },
                                explanations: [
                                    "reduce is useful for any aggregation operation.",
                                    "The lambda can be replaced by operator.mul for better performance."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Converting a list of strings to integers using map(int, list).",
                            "Filtering a list of users based on age or status.",
                            "Computing the sum of squares of numbers using map and reduce.",
                            "Processing a stream of data where each item is transformed and filtered before aggregation.",
                            "Applying a function to all elements of a collection (e.g., data cleaning)."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to import reduce",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `nums = [1,2,3]
result = reduce(lambda a,b: a+b, nums)  # NameError: name 'reduce' is not defined`,
                                        explanations: [
                                            "In Python 3, reduce is not a built-in; it must be imported from functools.",
                                            "Using it without import raises NameError."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `from functools import reduce
nums = [1,2,3]
result = reduce(lambda a,b: a+b, nums)
print(result)  # 6`,
                                        explanations: [
                                            "Import reduce from functools before using."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always import reduce from functools in Python 3."
                                ]
                            },
                            {
                                description: "Using map/filter without consuming the iterator",
                                codeExamples: [
                                    {
                                        description: "Incorrect: expecting list but getting map object",
                                        code: `nums = [1,2,3]
squared = map(lambda x: x**2, nums)
print(squared)  # <map object at 0x...>`,
                                        explanations: [
                                            "In Python 3, map returns an iterator, not a list.",
                                            "Printing it directly shows the iterator object, not the values.",
                                            "You need to convert to list or iterate over it."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `nums = [1,2,3]
squared = list(map(lambda x: x**2, nums))
print(squared)  # [1,4,9]`,
                                        explanations: [
                                            "Wrap map with list() to get a list of results."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Remember that map and filter are lazy iterators in Python 3.",
                                    "Use list() or a loop to consume them."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - map - https://docs.python.org/3/library/functions.html#map",
                            "Python Official Documentation - filter - https://docs.python.org/3/library/functions.html#filter",
                            "Python Official Documentation - functools.reduce - https://docs.python.org/3/library/functools.html#functools.reduce",
                            "Real Python - map, filter, reduce - https://realpython.com/python-map-filter-reduce/"
                        ]
                    }
                ]
            },
            {
                title: "The functools Module: partial, reduce, lru_cache",
                definitions: [
                    "functools is a module that provides higher-order functions and operations on callable objects. Key functions include partial, reduce, and lru_cache, each serving different purposes.",
                    "functools.partial creates a new function with some arguments of an existing function pre-filled. functools.reduce is the same reduce discussed earlier. functools.lru_cache is a decorator that caches the results of a function, storing the most recent calls to avoid recomputation.",
                    "functools is a toolbox for working with functions. partial is like setting some knobs on a machine before use; reduce combines items; lru_cache is like a memory that remembers past answers so you don't have to recompute."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Using functools.partial to create a base-2 logarithm function",
                                    code: `import functools
import math

log2 = functools.partial(math.log, base=2)
print(log2(8))  # 3.0`,
                                    explanations: [
                                        "functools.partial(math.log, base=2) creates a new function where base is fixed to 2.",
                                        "Calling log2(8) is equivalent to math.log(8, base=2)."
                                    ]
                                },
                                {
                                    description: "Using lru_cache to memoize Fibonacci",
                                    code: `import functools

@functools.lru_cache(maxsize=None)
def fib(n):
    if n < 2:
        return n
    return fib(n-1) + fib(n-2)

print(fib(10))  # 55 (computed efficiently)`,
                                    explanations: [
                                        "@functools.lru_cache(maxsize=None) caches results for all arguments.",
                                        "Recursive calls reuse cached values, turning O(2^n) into O(n)."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using partial to create a file opener with default encoding",
                                codeExamples: [
                                    {
                                        description: "Partial application for open with utf-8",
                                        code: `import functools

open_utf8 = functools.partial(open, encoding='utf-8')
# Usage: with open_utf8('file.txt', 'r') as f: ...`,
                                        explanations: [
                                            "partial fixes the encoding argument to 'utf-8'.",
                                            "open_utf8 can be called like open but with encoding preset."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `# (No output; this is a demonstration of setup)`,
                                    explanations: [
                                        "The example shows how to create a partially applied function.",
                                        "It would be used in actual file operations."
                                    ]
                                },
                                explanations: [
                                    "partial is great for reducing repetitive argument passing.",
                                    "Common in libraries that offer many optional parameters."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Creating a function that always sorts with a specific key using partial.",
                            "Using reduce to compute product of numbers in a list.",
                            "Decorating expensive database query functions with lru_cache.",
                            "Partial application for callbacks in GUI where extra context is needed.",
                            "Combining partial with map to apply a function with fixed arguments to an iterable."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using lru_cache on a function with unhashable arguments",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import functools
@functools.lru_cache
def process_list(lst):
    return sum(lst)

print(process_list([1,2,3]))  # TypeError: unhashable type: 'list'`,
                                        explanations: [
                                            "lru_cache uses a dictionary to store results, and dictionary keys must be hashable.",
                                            "A list is unhashable, so it cannot be used as a key.",
                                            "This raises TypeError."
                                        ]
                                    },
                                    {
                                        description: "Correct: convert to tuple",
                                        code: `import functools
@functools.lru_cache
def process_tuple(tup):
    return sum(tup)

print(process_tuple((1,2,3)))  # 6`,
                                        explanations: [
                                            "Use a tuple instead of a list, since tuples are hashable.",
                                            "Or ensure arguments are hashable before caching."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "lru_cache requires hashable arguments; check data types.",
                                    "Convert unhashable types to hashable ones (e.g., tuple, frozenset)."
                                ]
                            },
                            {
                                description: "Incorrect order of arguments in partial",
                                codeExamples: [
                                    {
                                        description: "Incorrect: positional argument fixed incorrectly",
                                        code: `import functools
def divide(a, b):
    return a / b

# Intend to create divide_by_2 (i.e., divide(x, 2))
divide_by_2 = functools.partial(divide, 2)
print(divide_by_2(10))  # 0.2, but expected 5.0`,
                                        explanations: [
                                            "partial(divide, 2) fixes the first positional argument a=2.",
                                            "So divide_by_2(10) calls divide(2, 10) = 0.2, not divide(10, 2).",
                                            "To fix the second argument, use keyword: partial(divide, b=2)."
                                        ]
                                    },
                                    {
                                        description: "Correct: fix keyword argument",
                                        code: `import functools
def divide(a, b):
    return a / b

divide_by_2 = functools.partial(divide, b=2)
print(divide_by_2(10))  # 5.0`,
                                        explanations: [
                                            "Using b=2 fixes the divisor.",
                                            "Now divide_by_2(10) calls divide(10, b=2)."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Be careful with positional vs keyword arguments in partial.",
                                    "Use keyword arguments for clarity when fixing non-first parameters."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - functools - https://docs.python.org/3/library/functools.html",
                            "Python Official Documentation - functools.partial - https://docs.python.org/3/library/functools.html#functools.partial",
                            "Python Official Documentation - functools.lru_cache - https://docs.python.org/3/library/functools.html#functools.lru_cache",
                            "Real Python - Python functools - https://realpython.com/python-functools/"
                        ]
                    }
                ]
            },
            {
                title: "Custom Higher-Order Functions and Composition",
                definitions: [
                    "Custom higher-order functions are user-defined functions that accept other functions as arguments or return functions. Composition is the act of combining two or more functions to create a new function where the output of one becomes the input of the next.",
                    "In Python, you can define your own higher-order functions by declaring parameters that are callable or by returning a function from within another function. Composition can be implemented manually or using libraries, creating a pipeline of functions.",
                    "Writing your own higher-order functions is like building your own machine that uses other machines (functions) as parts. Composition is connecting machines in a chain so that the output of one feeds into the next."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Custom function that applies a function twice",
                                    code: `def apply_twice(func, value):
    return func(func(value))

def add_one(x):
    return x + 1

print(apply_twice(add_one, 5))  # 7`,
                                    explanations: [
                                        "apply_twice takes a function and a value, then calls func twice: func(func(value)).",
                                        "add_one(5) -> 6, add_one(6) -> 7."
                                    ]
                                },
                                {
                                    description: "Function composition helper",
                                    code: `def compose(f, g):
    return lambda x: f(g(x))

def square(x):
    return x ** 2

def increment(x):
    return x + 1

increment_then_square = compose(square, increment)
print(increment_then_square(5))  # 36 (increment -> 6, square -> 36)`,
                                    explanations: [
                                        "compose takes two functions and returns a new function that applies g first, then f.",
                                        "The returned lambda captures f and g."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "A pipeline function that applies multiple functions in sequence",
                                codeExamples: [
                                    {
                                        description: "Pipeline of functions",
                                        code: `def pipeline(value, *funcs):
    result = value
    for func in funcs:
        result = func(result)
    return result

def add_one(x):
    return x + 1

def double(x):
    return x * 2

def square(x):
    return x ** 2

print(pipeline(3, add_one, double, square))  # ((3+1)*2)^2 = 64`,
                                        explanations: [
                                            "pipeline takes an initial value and any number of functions.",
                                            "It applies each function in order, passing the result to the next.",
                                            "The example: 3 -> add_one -> 4 -> double -> 8 -> square -> 64."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `64`,
                                    explanations: [
                                        "3 + 1 = 4, 4 * 2 = 8, 8^2 = 64."
                                    ]
                                },
                                explanations: [
                                    "This is a simple implementation of function composition.",
                                    "Useful for data transformation chains."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Creating middleware pipelines in web frameworks where each function processes a request.",
                            "Building data processing pipelines for ETL (extract, transform, load) tasks.",
                            "Implementing plugin systems where functions are registered and called in order.",
                            "Writing utility functions that accept transformation functions for custom behavior.",
                            "Composing validators or parsers in a pipeline."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to call the function parameter",
                                codeExamples: [
                                    {
                                        description: "Incorrect: returning function instead of calling it",
                                        code: `def apply(func, x):
    return func  # should be func(x)

result = apply(len, "hello")
print(result)  # <built-in function len>`,
                                        explanations: [
                                            "The function returns the function object itself, not the result of calling it.",
                                            "This is a common mistake."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def apply(func, x):
    return func(x)

result = apply(len, "hello")
print(result)  # 5`,
                                        explanations: [
                                            "Call func(x) to invoke it."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always call the function parameter when you intend to execute it."
                                ]
                            },
                            {
                                description: "Incorrect composition order",
                                codeExamples: [
                                    {
                                        description: "Incorrect: compose(f,g) applied as f(g(x)) but expecting g(f(x))",
                                        code: `def compose(f, g):
    return lambda x: f(g(x))

def double(x):
    return x * 2

def increment(x):
    return x + 1

# User expects increment then double? Actually compose(double, increment) gives double(increment(x))
# If they wanted increment after double, they should compose(increment, double)
wrong_order = compose(increment, double)  # increment(double(x))
print(wrong_order(3))  # 7, but maybe expected 8?`,
                                        explanations: [
                                            "The order of composition is crucial.",
                                            "compose(f, g) applies g first, then f.",
                                            "If the user expected double first, they should use compose(double, increment).",
                                            "This is not an error per se, but a logical mistake."
                                        ]
                                    },
                                    {
                                        description: "Correct: clarify order",
                                        code: `def compose(f, g):
    return lambda x: f(g(x))

# To get double(increment(x)), use compose(double, increment)
correct = compose(double, increment)
print(correct(3))  # 8`,
                                        explanations: [
                                            "Now g=increment, f=double, so double(increment(3)) = double(4)=8."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Be explicit about the order in which functions are applied.",
                                    "Document your compose function clearly."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Function definitions - https://docs.python.org/3/reference/compound_stmts.html#function-definitions",
                            "Real Python - Writing Higher-Order Functions - https://realpython.com/python-functional-programming/#higher-order-functions",
                            "Fluent Python (book) - Chapter on Function Decorators and Closures"
                        ]
                    }
                ]
            },
            {
                title: "Using Higher-Order Functions with Lambda Expressions",
                definitions: [
                    "Lambda expressions, also called anonymous functions, are small inline functions defined with the lambda keyword. They are often used as arguments to higher-order functions when a simple, one-expression function is needed.",
                    "In Python, a lambda expression has the form: lambda arguments: expression. It evaluates to a function object that, when called, returns the value of the expression. Lambdas can have any number of arguments but only a single expression, which cannot contain statements or assignments.",
                    "Lambda functions are like quick sticky notes: you write a tiny function on the fly without giving it a name. They are handy when you need a simple operation just for one place, like sorting or filtering."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Using lambda with sorted key",
                                    code: `students = [('Alice', 25), ('Bob', 20), ('Charlie', 23)]
sorted_by_age = sorted(students, key=lambda student: student[1])
print(sorted_by_age)  # [('Bob', 20), ('Charlie', 23), ('Alice', 25)]`,
                                    explanations: [
                                        "The lambda takes a tuple student and returns student[1] (age) as the sorting key.",
                                        "sorted uses this key to order the list."
                                    ]
                                },
                                {
                                    description: "Lambda with map and filter",
                                    code: `nums = [1, 2, 3, 4, 5]
squares = list(map(lambda x: x**2, nums))
evens = list(filter(lambda x: x % 2 == 0, nums))
print(squares)  # [1,4,9,16,25]
print(evens)    # [2,4]`,
                                    explanations: [
                                        "The lambda for map squares each number.",
                                        "The lambda for filter tests evenness."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Sorting a list of dictionaries by a key using lambda",
                                codeExamples: [
                                    {
                                        description: "Sort list of dicts by 'age'",
                                        code: `people = [{'name': 'Alice', 'age': 30}, {'name': 'Bob', 'age': 25}]
people_sorted = sorted(people, key=lambda p: p['age'])
print(people_sorted)  # [{'name': 'Bob', 'age': 25}, {'name': 'Alice', 'age': 30}]`,
                                        explanations: [
                                            "The lambda extracts the 'age' field from each dict.",
                                            "sorted uses that value to order the list."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `[{'name': 'Bob', 'age': 25}, {'name': 'Alice', 'age': 30}]`,
                                    explanations: [
                                        "Bob (25) comes before Alice (30)."
                                    ]
                                },
                                explanations: [
                                    "Lambda is perfect for simple key extraction."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Sorting a list of objects by a specific attribute.",
                            "Filtering a list of numbers or strings based on a condition.",
                            "Creating small transformation functions inline for map.",
                            "Passing a custom comparison to functions like max or min.",
                            "Using lambdas in GUI callbacks for simple actions."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Trying to include a statement in lambda",
                                codeExamples: [
                                    {
                                        description: "Incorrect: assignment inside lambda",
                                        code: `f = lambda x: y = x + 1  # SyntaxError`,
                                        explanations: [
                                            "Lambda cannot contain assignment statements.",
                                            "It must be a single expression.",
                                            "This is a syntax error."
                                        ]
                                    },
                                    {
                                        description: "Correct: use expression",
                                        code: `f = lambda x: x + 1
print(f(5))  # 6`,
                                        explanations: [
                                            "The body is an expression, which is allowed."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Lambdas are limited to expressions only.",
                                    "If you need statements, define a named function using def."
                                ]
                            },
                            {
                                description: "Overly complex lambda reducing readability",
                                codeExamples: [
                                    {
                                        description: "Incorrect: too much logic in lambda",
                                        code: `# Hard to read
result = list(map(lambda x: x**2 if x > 0 else -x**2, range(-5, 6)))`,
                                        explanations: [
                                            "This lambda contains a conditional expression, which is okay but may be hard to read.",
                                            "For complex logic, a named function is clearer."
                                        ]
                                    },
                                    {
                                        description: "Correct: use named function",
                                        code: `def transform(x):
    if x > 0:
        return x**2
    else:
        return -x**2

result = list(map(transform, range(-5, 6)))
print(result)`,
                                        explanations: [
                                            "Defining a named function makes the code self-documenting and easier to test.",
                                            "Use lambda only for very simple operations."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Readability should trump conciseness; if a lambda is hard to understand, refactor to a def."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Lambda expressions - https://docs.python.org/3/reference/expressions.html#lambda",
                            "Real Python - Lambda Functions in Python - https://realpython.com/python-lambda/"
                        ]
                    }
                ]
            }
        ]
    }
]