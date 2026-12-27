import { type Components } from "../../../../components/Documentation"

export const PythonDecorators: Components[] = [
    {
        title: "Python Decorators",
        definitions: [
            "A decorator is a callable object that takes another function (or class) as an argument, extends its behavior, and returns a new function (or class) without permanently modifying the original.",
            "In Python, decorators are implemented as higher-order functions or classes that accept a callable and return a callable. They are applied using the '@' syntax above a function or class definition. The decorator typically wraps the original callable in a closure or instance that can execute code before and after the original call, and may modify arguments or return values.",
            "Think of a decorator as a wrapper or a sticker you place on a function. It adds extra abilities to that function without changing its code, like adding a timer or a login check before the function runs."
        ],
        lists: [
            {
                title: "First-Class Functions and Higher-Order Functions",
                definitions: [
                    "First-class functions are functions that can be assigned to variables, passed as arguments, and returned from other functions. Higher-order functions are functions that accept other functions as parameters or return functions as results.",
                    "In Python, functions are objects. They can be stored in data structures, passed to other functions, and returned from functions. Higher-order functions leverage this to create abstractions like map, filter, and decorators.",
                    "Imagine you have a tool that can not only do work itself but can also take another tool, modify it, and give you back a new tool. That's what higher-order functions do with functions."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Assigning function to variable and passing to another function",
                                    code: `def greet(name):
    return f"Hello, {name}!"

# Assign function to variable
greeter = greet
print(greeter("Alice"))  # Hello, Alice!

# Pass function as argument
def apply(func, arg):
    return func(arg)

print(apply(greet, "Bob"))  # Hello, Bob!

# Return function from function
def make_adder(n):
    def adder(x):
        return x + n
    return adder

add5 = make_adder(5)
print(add5(3))  # 8`,
                                    explanations: [
                                        "greeter is assigned the function object greet, so greeter('Alice') calls greet.",
                                        "apply takes a function func and an argument arg, then calls func(arg).",
                                        "make_adder returns the inner function adder, which is a closure that remembers n.",
                                        "add5 is a function that adds 5 to its argument."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using a higher-order function to create a multiplier",
                                codeExamples: [
                                    {
                                        description: "make_multiplier returns a function that multiplies by a given factor",
                                        code: `def make_multiplier(factor):
    def multiplier(x):
        return x * factor
    return multiplier

double = make_multiplier(2)
triple = make_multiplier(3)

print(double(10))  # 20
print(triple(10))  # 30`,
                                        explanations: [
                                            "make_multiplier is a higher-order function that returns the inner multiplier function.",
                                            "The inner function captures factor from the enclosing scope.",
                                            "double and triple are two different closures with different factor values."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `20
30`,
                                    explanations: [
                                        "double(10) calls multiplier with x=10 and factor=2, returns 20.",
                                        "triple(10) uses factor=3, returns 30."
                                    ]
                                },
                                explanations: [
                                    "This example demonstrates function factory pattern using higher-order functions.",
                                    "It is the foundation for decorators that accept arguments."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Using map, filter, and sorted with key functions as higher-order functions.",
                            "Passing comparison functions to sorting algorithms.",
                            "Creating callbacks for GUI event handlers.",
                            "Implementing function decorators that wrap and modify behavior.",
                            "Writing utility functions that accept a function to customize processing."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting parentheses when passing function reference",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def greet():
    print("Hello")

def call_twice(func):
    func()
    func()

call_twice(greet())  # TypeError: 'NoneType' object is not callable`,
                                        explanations: [
                                            "greet() calls the function immediately and returns None.",
                                            "None is passed to call_twice, which then tries to call None(), causing TypeError.",
                                            "You should pass greet (without parentheses) to pass the function object."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def greet():
    print("Hello")

def call_twice(func):
    func()
    func()

call_twice(greet)  # prints Hello twice`,
                                        explanations: [
                                            "Pass the function object greet, not the result of calling it.",
                                            "call_twice receives the function and calls it twice."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Be mindful of when to call a function and when to pass it as an argument.",
                                    "Use function name without parentheses to pass the function itself."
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
                title: "Basic Function Decorator",
                definitions: [
                    "A basic function decorator is a function that takes another function as an argument, defines a nested wrapper function that adds behavior before and/or after calling the original function, and returns the wrapper.",
                    "Technically, a decorator is a callable that receives a function object as input and returns a new function object (usually a closure). The wrapper function typically uses *args and **kwargs to accept any arguments, calls the original function, and optionally modifies its result. The '@decorator' syntax is syntactic sugar for 'function = decorator(function)'.",
                    "A decorator is like a gift wrapper: you put a function inside a box, add some ribbons and labels (extra code), and hand it back. The original function still does its job, but now it also does extra things."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Simple logging decorator",
                                    code: `def logger(func):
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__} with args={args}, kwargs={kwargs}")
        result = func(*args, **kwargs)
        print(f"{func.__name__} returned {result}")
        return result
    return wrapper

@logger
def add(a, b):
    return a + b

print(add(3, 4))`,
                                    explanations: [
                                        "logger is a decorator: it takes func and returns wrapper.",
                                        "wrapper prints a message before calling func, then calls func, prints the result, and returns it.",
                                        "The @logger line is equivalent to add = logger(add).",
                                        "When add(3,4) is called, wrapper executes: prints 'Calling add...', calls original add(3,4) which returns 7, prints 'add returned 7', returns 7."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Timing decorator that measures execution time",
                                codeExamples: [
                                    {
                                        description: "Complete script with timing decorator",
                                        code: `import time

def timer(func):
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        end = time.perf_counter()
        print(f"{func.__name__} took {end - start:.6f} seconds")
        return result
    return wrapper

@timer
def slow_function():
    time.sleep(1)
    return "Done"

print(slow_function())`,
                                        explanations: [
                                            "timer is a decorator that records start time, calls the original function, records end time, prints duration, and returns the result.",
                                            "The wrapper uses *args and **kwargs to pass any arguments.",
                                            "slow_function sleeps for 1 second, and timer prints the elapsed time.",
                                            "Output will show the time taken and then 'Done'."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `slow_function took 1.000123 seconds
Done`,
                                    explanations: [
                                        "The exact time may vary but will be around 1 second.",
                                        "The wrapper prints the duration, then the original function's return value is printed by the outer print."
                                    ]
                                },
                                explanations: [
                                    "This decorator is useful for performance profiling.",
                                    "The original function's return value is preserved and returned."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Logging function calls and their arguments for debugging.",
                            "Measuring execution time of functions for performance analysis.",
                            "Checking user authentication before executing a view function.",
                            "Caching results of expensive function calls (memoization).",
                            "Validating input parameters or output values automatically."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to return the wrapper from the decorator",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def broken_decorator(func):
    def wrapper(*args, **kwargs):
        print("Before")
        result = func(*args, **kwargs)
        print("After")
        return result
    # missing return wrapper

@broken_decorator
def greet():
    print("Hello")

greet()  # TypeError: 'NoneType' object is not callable`,
                                        explanations: [
                                            "The decorator function does not return the wrapper.",
                                            "After applying @broken_decorator, greet becomes None because broken_decorator returns None.",
                                            "Calling greet() tries to call None, raising TypeError."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def fixed_decorator(func):
    def wrapper(*args, **kwargs):
        print("Before")
        result = func(*args, **kwargs)
        print("After")
        return result
    return wrapper

@fixed_decorator
def greet():
    print("Hello")

greet()`,
                                        explanations: [
                                            "The decorator now returns wrapper.",
                                            "After @fixed_decorator, greet is replaced by wrapper, which is callable.",
                                            "Output: Before, Hello, After."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "A decorator must return a callable; usually the wrapper function.",
                                    "Check that the decorator has a return statement."
                                ]
                            },
                            {
                                description: "Wrapper doesn't pass arguments correctly",
                                codeExamples: [
                                    {
                                        description: "Incorrect: wrapper with fixed arguments",
                                        code: `def bad_decorator(func):
    def wrapper(a, b):  # only accepts two args
        print("Calling")
        return func(a, b)
    return wrapper

@bad_decorator
def multiply(x, y):
    return x * y

print(multiply(3, 4))  # works
print(multiply(3))     # TypeError: wrapper() missing 1 required positional argument: 'b'`,
                                        explanations: [
                                            "The wrapper expects exactly two arguments, but the original function may be called with different numbers.",
                                            "This breaks if the function is called with one or three arguments.",
                                            "It also doesn't support keyword arguments."
                                        ]
                                    },
                                    {
                                        description: "Correct: use *args and **kwargs",
                                        code: `def good_decorator(func):
    def wrapper(*args, **kwargs):
        print("Calling")
        return func(*args, **kwargs)
    return wrapper

@good_decorator
def multiply(x, y):
    return x * y

print(multiply(3, 4))  # works, prints Calling then 12
print(multiply(3))     # still TypeError from original function, but wrapper handles any args`,
                                        explanations: [
                                            "The wrapper uses *args and **kwargs to accept any arguments.",
                                            "It passes them unchanged to the original function.",
                                            "The original function then raises TypeError if arguments don't match, but the wrapper itself doesn't cause that."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always use *args and **kwargs in the wrapper to make the decorator generic.",
                                    "This ensures the decorator works with functions of any signature."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Function definitions (Decorators) - https://docs.python.org/3/reference/compound_stmts.html#function-definitions",
                            "PEP 318 - Decorators for Functions and Methods - https://peps.python.org/pep-0318/",
                            "Real Python - Primer on Python Decorators - https://realpython.com/primer-on-python-decorators/"
                        ]
                    }
                ]
            },
            {
                title: "Decorator Factories (Decorators with Arguments)",
                definitions: [
                    "A decorator factory is a function that takes configuration arguments and returns a decorator. The returned decorator is then applied to the target function, allowing parameterization of the decorator's behavior.",
                    "Technically, a decorator factory is a higher-order function that returns a decorator function. When using '@factory(args)', Python first calls factory(args) to get the decorator, then applies that decorator to the following function. This adds another layer of closure to capture the factory arguments.",
                    "A decorator factory is like a customization service. You tell it what settings you want, and it gives you a decorator tailored to those settings. Then you apply that tailored decorator to your function."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Parameterized retry decorator",
                                    code: `def retry(times):
    def decorator(func):
        def wrapper(*args, **kwargs):
            for attempt in range(times):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    print(f"Attempt {attempt+1} failed: {e}")
                    if attempt == times - 1:
                        raise
        return wrapper
    return decorator

@retry(3)
def unstable_function():
    import random
    if random.random() < 0.5:
        raise ValueError("Random failure")
    return "Success"

print(unstable_function())`,
                                    explanations: [
                                        "retry is a decorator factory: it takes times and returns decorator.",
                                        "decorator takes func and returns wrapper.",
                                        "wrapper retries func up to times times if an exception occurs.",
                                        "On the last attempt, it re-raises the exception.",
                                        "The output will vary due to randomness; it may print failures and eventually succeed or raise after 3 attempts."
                                    ]
                                },
                                {
                                    description: "Using factory with multiple arguments",
                                    code: `def repeat(times, delay=0):
    import time
    def decorator(func):
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
                time.sleep(delay)
            return result
        return wrapper
    return decorator

@repeat(3, delay=0.5)
def say_hello():
    print("Hello")

say_hello()`,
                                    explanations: [
                                        "repeat factory accepts times and optional delay.",
                                        "The wrapper calls the original function times times, sleeping delay seconds between calls.",
                                        "This prints 'Hello' three times with 0.5s pauses."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Parameterized logging decorator with log level",
                                codeExamples: [
                                    {
                                        description: "Log decorator that accepts a level",
                                        code: `def log(level):
    def decorator(func):
        def wrapper(*args, **kwargs):
            print(f"[{level}] Calling {func.__name__}")
            result = func(*args, **kwargs)
            print(f"[{level}] {func.__name__} returned")
            return result
        return wrapper
    return decorator

@log("DEBUG")
def add(a, b):
    return a + b

@log("INFO")
def subtract(a, b):
    return a - b

print(add(3,4))
print(subtract(10,5))`,
                                        explanations: [
                                            "log is a factory that takes a level string.",
                                            "The returned decorator wraps the function and prints log messages with that level.",
                                            "add is decorated with level 'DEBUG', subtract with 'INFO'.",
                                            "When called, each wrapper prints the appropriate level messages."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `[DEBUG] Calling add
[DEBUG] add returned
7
[INFO] Calling subtract
[INFO] subtract returned
5`,
                                    explanations: [
                                        "For add, the wrapper prints '[DEBUG] Calling add', calls original add (returns 7), prints '[DEBUG] add returned', then the outer print prints 7.",
                                        "For subtract, similar with 'INFO' and result 5."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates how factory arguments customize the decorator's behavior.",
                                    "The same decorator pattern can be reused with different configurations."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Creating a retry decorator with configurable retries and backoff.",
                            "Implementing a rate limiter with a maximum calls per second parameter.",
                            "Registering routes with a prefix in a web framework.",
                            "Applying a permission check with different roles (e.g., @permission('admin')).",
                            "Building a caching decorator with a configurable time-to-live."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting one level of nesting in factory",
                                codeExamples: [
                                    {
                                        description: "Incorrect: factory returns wrapper directly instead of decorator",
                                        code: `def wrong_factory(times):
    def wrapper(func):
        for _ in range(times):
            func()
    return wrapper  # This is not a decorator; it's a function that expects func but doesn't return a wrapper

@wrong_factory(3)
def greet():
    print("Hello")

# This will fail at decoration time because wrong_factory(3) returns wrapper which expects func,
# but Python treats wrapper as the decorator and passes greet to it, then wrapper executes func in loop during decoration,
# and returns None, so greet becomes None.
# Then calling greet() raises TypeError.`,
                                        explanations: [
                                            "The factory should return a decorator, which is a function that takes func and returns a new function.",
                                            "Here the factory returns wrapper, which is not a decorator: it takes func and calls it multiple times immediately, returning None.",
                                            "This breaks the decoration process."
                                        ]
                                    },
                                    {
                                        description: "Correct: three nested levels",
                                        code: `def correct_factory(times):
    def decorator(func):
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@correct_factory(3)
def greet():
    print("Hello")

greet()  # prints Hello three times`,
                                        explanations: [
                                            "The factory returns decorator, which returns wrapper.",
                                            "wrapper calls the original function multiple times when invoked.",
                                            "Decoration works correctly."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Ensure the decorator factory returns a decorator function that itself returns a wrapper.",
                                    "Common mistake: forgetting the middle layer."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Function definitions (Decorators) - https://docs.python.org/3/reference/compound_stmts.html#function-definitions",
                            "Real Python - Decorators with Arguments - https://realpython.com/primer-on-python-decorators/#decorators-with-arguments",
                            "PEP 318 - Decorators for Functions and Methods - https://peps.python.org/pep-0318/"
                        ]
                    }
                ]
            },
            {
                title: "Preserving Metadata with functools.wraps",
                definitions: [
                    "functools.wraps is a decorator for the wrapper function inside a decorator that copies the original function's metadata (such as __name__, __doc__, __module__, __qualname__, and attributes) to the wrapper, making the decorated function look like the original.",
                    "Technically, functools.wraps is a convenience function that applies functools.update_wrapper to the wrapper function, using the original function as the template. It copies attributes like __name__, __doc__, __module__, __qualname__, __annotations__, and updates the wrapper's __dict__ with the original's __dict__. This ensures introspection tools see the original identity.",
                    "When you wrap a gift, you might put a label on it that says what's inside. functools.wraps is like that label: it keeps the original function's name and documentation attached to the wrapper, so people can still tell what it is."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Decorator with and without functools.wraps",
                                    code: `import functools

def without_wraps(func):
    def wrapper(*args, **kwargs):
        """Wrapper docstring"""
        return func(*args, **kwargs)
    return wrapper

def with_wraps(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        """Wrapper docstring"""
        return func(*args, **kwargs)
    return wrapper

@without_wraps
def greet():
    """Say hello."""
    print("Hello")

@with_wraps
def farewell():
    """Say goodbye."""
    print("Goodbye")

print(greet.__name__)    # wrapper
print(greet.__doc__)     # Wrapper docstring
print(farewell.__name__) # farewell
print(farewell.__doc__)  # Say goodbye.`,
                                    explanations: [
                                        "without_wraps does not copy metadata, so greet.__name__ becomes 'wrapper' and docstring is the wrapper's.",
                                        "with_wraps uses @functools.wraps(func), so farewell retains its original name and docstring.",
                                        "The original function's docstring is preserved."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using functools.wraps with a logging decorator",
                                codeExamples: [
                                    {
                                        description: "Complete example showing metadata preservation",
                                        code: `import functools

def logged(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__}")
        return func(*args, **kwargs)
    return wrapper

@logged
def process_data(data):
    """Process the given data and return result."""
    return data.upper()

print(process_data.__name__)  # process_data
print(process_data.__doc__)   # Process the given data and return result.
print(process_data("hello"))  # prints Calling process_data, then HELLO`,
                                        explanations: [
                                            "The logged decorator uses wraps to preserve process_data's metadata.",
                                            "After decoration, process_data.__name__ remains 'process_data', not 'wrapper'.",
                                            "The docstring is preserved.",
                                            "When called, the wrapper prints the function name and then calls the original function."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `process_data
Process the given data and return result.
Calling process_data
HELLO`,
                                    explanations: [
                                        "First two lines show preserved metadata.",
                                        "The third line is the print from wrapper, and the last is the returned upper-case string."
                                    ]
                                },
                                explanations: [
                                    "This example illustrates why wraps is important.",
                                    "Without wraps, __name__ would be 'wrapper' and __doc__ would be None or the wrapper's docstring."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Ensuring that Flask view functions retain their names for URL routing.",
                            "Allowing debugging tools to display the correct function name in tracebacks.",
                            "Maintaining docstrings for automatic documentation generation.",
                            "Preserving function attributes used by testing frameworks (e.g., pytest).",
                            "Enabling introspection in IPython and Jupyter."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to import functools.wraps",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def my_decorator(func):
    @wraps(func)  # NameError: name 'wraps' is not defined
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper`,
                                        explanations: [
                                            "wraps is not defined unless imported from functools.",
                                            "This raises NameError at decoration time."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `import functools

def my_decorator(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper`,
                                        explanations: [
                                            "Import functools and use functools.wraps.",
                                            "Or use 'from functools import wraps' and then just @wraps(func)."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Remember to import functools or wraps before using it."
                                ]
                            },
                            {
                                description: "Using wraps on the wrong function or omitting the original function",
                                codeExamples: [
                                    {
                                        description: "Incorrect: wrong argument to wraps",
                                        code: `def outer_decorator(func):
    def inner_decorator(inner_func):
        @functools.wraps(func)  # Should be inner_func, not func
        def wrapper(*args, **kwargs):
            return inner_func(*args, **kwargs)
        return wrapper
    return inner_decorator`,
                                        explanations: [
                                            "Here, func is the outer function's argument, not the function being wrapped by inner_decorator.",
                                            "The wrapper should preserve metadata of inner_func, but wraps(func) copies outer func's metadata.",
                                            "This leads to incorrect metadata."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def outer_decorator(func):
    def inner_decorator(inner_func):
        @functools.wraps(inner_func)  # Correct
        def wrapper(*args, **kwargs):
            return inner_func(*args, **kwargs)
        return wrapper
    return inner_decorator`,
                                        explanations: [
                                            "Use the correct function reference (the one being wrapped) as the argument to wraps."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Ensure wraps receives the function that is being wrapped, not some other function in the enclosing scope."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - functools.wraps - https://docs.python.org/3/library/functools.html#functools.wraps",
                            "Python Official Documentation - functools.update_wrapper - https://docs.python.org/3/library/functools.html#functools.update_wrapper",
                            "Real Python - Using functools.wraps - https://realpython.com/primer-on-python-decorators/#preserving-metadata"
                        ]
                    }
                ]
            },
            {
                title: "Class-based Decorators",
                definitions: [
                    "A class-based decorator is a class that implements the __call__ method, allowing its instances to be used as decorators. The __init__ method can be used to configure the decorator (for decorator factories), and __call__ receives the function to be decorated and returns a wrapper (or modifies the instance to be callable).",
                    "Technically, a class can be used as a decorator if it defines __call__. When used as a simple decorator, the class's __init__ takes the function, and __call__ is the wrapper that executes around the original function. When used as a decorator factory, __init__ takes the configuration arguments and returns an instance; then __call__ takes the function and may store it and return self (or another callable).",
                    "A class-based decorator is like a specialized machine: you can set it up with certain settings (if factory), and then when you pass a function to it, it produces a wrapped function. The class can keep extra state, which is useful for more complex decorators."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Simple class-based decorator (no arguments)",
                                    code: `class CountCalls:
    def __init__(self, func):
        self.func = func
        self.count = 0
    
    def __call__(self, *args, **kwargs):
        self.count += 1
        print(f"Call {self.count} of {self.func.__name__}")
        return self.func(*args, **kwargs)

@CountCalls
def say_hello():
    print("Hello!")

say_hello()
say_hello()`,
                                    explanations: [
                                        "CountCalls.__init__ receives the original function and stores it along with a counter.",
                                        "__call__ increments the counter, prints the call number, and calls the original function.",
                                        "The decorated say_hello is now an instance of CountCalls, which is callable.",
                                        "Each call updates the count, demonstrating stateful behavior."
                                    ]
                                },
                                {
                                    description: "Class-based decorator factory (with arguments)",
                                    code: `class Repeat:
    def __init__(self, times):
        self.times = times
    
    def __call__(self, func):
        def wrapper(*args, **kwargs):
            for _ in range(self.times):
                result = func(*args, **kwargs)
            return result
        return wrapper

@Repeat(3)
def greet():
    print("Hi")

greet()`,
                                    explanations: [
                                        "Repeat.__init__ takes the configuration argument times.",
                                        "Repeat.__call__ is invoked with the function when used as a decorator; it returns a wrapper closure.",
                                        "The wrapper uses self.times to repeat the original function.",
                                        "This shows how class-based factories work."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Stateful caching decorator using a class",
                                codeExamples: [
                                    {
                                        description: "Class-based memoization",
                                        code: `import functools

class Memoize:
    def __init__(self, func):
        functools.update_wrapper(self, func)
        self.func = func
        self.cache = {}
    
    def __call__(self, *args):
        if args not in self.cache:
            self.cache[args] = self.func(*args)
        return self.cache[args]

@Memoize
def fibonacci(n):
    if n < 2:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

print(fibonacci(10))
print(fibonacci(10))  # cached`,
                                        explanations: [
                                            "Memoize.__init__ stores the original function and an empty cache; it also updates wrapper metadata using functools.update_wrapper.",
                                            "__call__ checks if args are in cache; if not, calls original and stores result.",
                                            "The instance itself is the decorated function, and it maintains the cache across calls.",
                                            "Recursive calls also use the cache, greatly speeding up Fibonacci."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `55
55`,
                                    explanations: [
                                        "First call to fibonacci(10) computes and caches many intermediate values.",
                                        "Second call immediately returns cached 55 without recomputation.",
                                        "The output shows 55 twice."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates how class-based decorators can naturally hold state.",
                                    "It also shows how to preserve metadata using functools.update_wrapper."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Implementing a caching decorator with a maximum cache size and eviction policy.",
                            "Creating a rate limiter that tracks the number of calls in a time window.",
                            "Building a decorator that manages a connection pool or resource.",
                            "Designing a decorator that records call statistics (count, total time, etc.).",
                            "Writing a decorator that integrates with a framework's context, storing request-specific data."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to make the instance callable or handle arguments properly",
                                codeExamples: [
                                    {
                                        description: "Incorrect: missing __call__",
                                        code: `class BrokenDecorator:
    def __init__(self, func):
        self.func = func

@BrokenDecorator
def hello():
    print("Hi")

hello()  # TypeError: 'BrokenDecorator' object is not callable`,
                                        explanations: [
                                            "The class does not define __call__, so instances are not callable.",
                                            "After decoration, hello is an instance of BrokenDecorator, which cannot be called.",
                                            "You must implement __call__ to make it callable."
                                        ]
                                    },
                                    {
                                        description: "Correct: add __call__",
                                        code: `class FixedDecorator:
    def __init__(self, func):
        self.func = func
    def __call__(self, *args, **kwargs):
        return self.func(*args, **kwargs)

@FixedDecorator
def hello():
    print("Hi")

hello()  # prints Hi`,
                                        explanations: [
                                            "The __call__ method delegates to the original function.",
                                            "Now the instance is callable and works as a decorator."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "A class-based decorator must have a __call__ method.",
                                    "Without it, the instance is not callable and cannot replace the function."
                                ]
                            },
                            {
                                description: "Class-based factory with incorrect __call__ return",
                                codeExamples: [
                                    {
                                        description: "Incorrect: __call__ returns None",
                                        code: `class BadFactory:
    def __init__(self, times):
        self.times = times
    def __call__(self, func):
        def wrapper(*args, **kwargs):
            for _ in range(self.times):
                func(*args, **kwargs)
        # missing return wrapper

@BadFactory(2)
def greet():
    print("Hello")

greet()  # TypeError: 'NoneType' object is not callable`,
                                        explanations: [
                                            "When used as a factory, __call__ receives the function and should return a callable (wrapper).",
                                            "If __call__ does not return the wrapper, the decorator returns None, and greet becomes None.",
                                            "Calling greet() then fails."
                                        ]
                                    },
                                    {
                                        description: "Correct: return wrapper",
                                        code: `class GoodFactory:
    def __init__(self, times):
        self.times = times
    def __call__(self, func):
        def wrapper(*args, **kwargs):
            for _ in range(self.times):
                func(*args, **kwargs)
        return wrapper

@GoodFactory(2)
def greet():
    print("Hello")

greet()  # prints Hello twice`,
                                        explanations: [
                                            "__call__ returns the wrapper function.",
                                            "The decorator correctly replaces greet with wrapper."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "In a class-based decorator factory, __call__ must return a callable.",
                                    "Common mistake: forgetting the return statement."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Callable types (__call__) - https://docs.python.org/3/reference/datamodel.html#object.__call__",
                            "Real Python - Class-based Decorators - https://realpython.com/primer-on-python-decorators/#class-based-decorators",
                            "PEP 3129 - Class Decorators - https://peps.python.org/pep-3129/"
                        ]
                    }
                ]
            },
            {
                title: "Stacking Decorators and Order of Execution",
                definitions: [
                    "Decorator stacking refers to applying multiple decorators to a single function by placing them on consecutive lines above the definition. The decorators are applied from bottom to top, and their execution at call time is from top to bottom (outermost to innermost).",
                    "Technically, when you stack decorators with @d1 and @d2 above a function f, Python executes f = d1(d2(f)). The bottom-most decorator (d2) is applied first, wrapping f, then d1 wraps that result. At call time, d1's wrapper runs first, then d2's wrapper, then the original f.",
                    "Stacking decorators is like putting on multiple layers of clothing. You put on the innermost layer first, then outer layers. When you take them off (or execute), you go from outer to inner."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Stacking two decorators",
                                    code: `def bold(func):
    def wrapper(*args, **kwargs):
        return f"<b>{func(*args, **kwargs)}</b>"
    return wrapper

def italic(func):
    def wrapper(*args, **kwargs):
        return f"<i>{func(*args, **kwargs)}</i>"
    return wrapper

@bold
@italic
def greet(name):
    return f"Hello, {name}"

print(greet("Alice"))`,
                                    explanations: [
                                        "The decorators are applied bottom-up: first italic wraps greet, then bold wraps the italic wrapper.",
                                        "Equivalent to greet = bold(italic(greet)).",
                                        "When greet('Alice') is called, bold's wrapper runs first, which calls italic's wrapper, which calls the original greet.",
                                        "Result: bold(italic('Hello, Alice')) -> '<b><i>Hello, Alice</i></b>'."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Stacking logging and timing decorators",
                                codeExamples: [
                                    {
                                        description: "Combining logger and timer",
                                        code: `import functools, time

def logger(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__}")
        return func(*args, **kwargs)
    return wrapper

def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        end = time.perf_counter()
        print(f"{func.__name__} took {end-start:.6f}s")
        return result
    return wrapper

@logger
@timer
def compute():
    time.sleep(0.1)
    return 42

print(compute())`,
                                        explanations: [
                                            "The order is @logger on top, @timer below, so timer is applied first, then logger wraps the timer wrapper.",
                                            "At call: logger wrapper prints 'Calling compute', then calls timer wrapper, which times the original compute, prints elapsed time, then returns 42.",
                                            "The outer print prints 42.",
                                            "Output order: Calling compute, (after execution) compute took ~0.1s, then 42."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Calling compute
compute took 0.100123s
42`,
                                    explanations: [
                                        "Logger runs first (prints 'Calling compute').",
                                        "Timer runs inside logger, measures time, prints elapsed.",
                                        "Finally, the original function's return value is printed."
                                    ]
                                },
                                explanations: [
                                    "This shows how stacking affects execution order: outer decorator's pre-code runs before inner's pre-code.",
                                    "The original function is called inside the innermost wrapper."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Combining authentication and rate limiting decorators in a web view.",
                            "Applying logging and caching to a function.",
                            "Using multiple validation decorators to check different constraints.",
                            "Stacking transaction management and retry decorators for database operations.",
                            "Creating a pipeline of data transformation decorators."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Incorrect order causing unexpected behavior",
                                codeExamples: [
                                    {
                                        description: "Incorrect: swapping order of decorators that depend on each other",
                                        code: `# Suppose we want to cache results and also log calls.
# If we apply cache outer, log inner, the log may not run on cache hits.
def cache(func):
    cache = {}
    def wrapper(*args):
        if args not in cache:
            cache[args] = func(*args)
        return cache[args]
    return wrapper

def log(func):
    def wrapper(*args):
        print(f"Calling {func.__name__}")
        return func(*args)
    return wrapper

@cache
@log
def add(a, b):
    return a + b

add(3,4)  # prints "Calling add"
add(3,4)  # no print because cache hit; log not called`,
                                        explanations: [
                                            "With @cache outer and @log inner, the log is inside cache.",
                                            "On a cache hit, log wrapper is not invoked, so no log message.",
                                            "If you want log on every call, swap the order to @log outer, @cache inner."
                                        ]
                                    },
                                    {
                                        description: "Correct: swap to ensure log on every call",
                                        code: `@log
@cache
def add(a, b):
    return a + b

add(3,4)  # prints "Calling add"
add(3,4)  # prints "Calling add" again, then cache hit inside`,
                                        explanations: [
                                            "Now log is outer, so it always prints before calling cache wrapper.",
                                            "Cache wrapper may return cached value without calling original function, but log already ran."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "The order of decorators matters; consider which pre/post code should run relative to others.",
                                    "Test behavior with repeated calls to ensure caching or other stateful decorators interact correctly."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Function definitions (Decorators) - https://docs.python.org/3/reference/compound_stmts.html#function-definitions",
                            "Real Python - Decorator Ordering - https://realpython.com/primer-on-python-decorators/#stacking-decorators",
                            "PEP 318 - Decorators for Functions and Methods - https://peps.python.org/pep-0318/"
                        ]
                    }
                ]
            }
        ]
    }
]