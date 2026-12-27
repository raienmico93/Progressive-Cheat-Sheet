import { type Components } from "../../../../components/Documentation"

export const PythonClosures: Components[] = [
    {
        title: "Python Closures",
        definitions: [
            "A closure is a function object that retains access to variables from its enclosing lexical scope even after that scope has finished executing, effectively 'closing over' those variables.",
            "In Python, a closure is created when a nested function references a variable from its enclosing function. The nested function becomes a closure if it is returned or passed elsewhere, and it carries with it a reference to the enclosing function's environment (the free variables). Technically, the function object has a __closure__ attribute containing cells for each free variable.",
            "Imagine a function inside another function that can 'remember' the values from the outer function even after the outer function is done running. It's like a backpack that carries some variables with it wherever it goes."
        ],
        lists: [
            {
                title: "Nested Functions and Variable Scoping (LEGB)",
                definitions: [
                    "Nested functions are functions defined inside other functions, creating a hierarchy of scopes. Variable scoping refers to the order in which Python looks up names: Local, Enclosing, Global, Built-in (LEGB).",
                    "Technically, when a name is referenced, Python searches the local scope, then any enclosing function scopes from innermost to outermost, then the module global scope, and finally built-ins. If the name is not found, a NameError is raised. Nested functions can read variables from enclosing scopes but cannot rebind them without a nonlocal declaration.",
                    "Think of scopes as nested boxes: a function can see variables in its own box and in any boxes that contain it, but it cannot change the contents of outer boxes unless explicitly allowed (nonlocal)."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic nested function and LEGB demonstration",
                                    code: `x = "global x"

def outer():
    x = "outer x"
    y = "outer y"
    
    def inner():
        x = "inner x"  # local to inner
        print(x)       # prints "inner x"
        print(y)       # prints "outer y" (from enclosing scope)
        # print(z)     # would raise NameError if z not defined anywhere
    
    inner()
    print(x)           # prints "outer x", inner's x is local to inner

outer()
print(x)               # prints "global x"`,
                                    explanations: [
                                        "Inside inner(), the assignment x = 'inner x' creates a new local variable x, shadowing outer's x.",
                                        "The print(y) statement finds y in the enclosing scope (outer).",
                                        "After inner() returns, outer's x remains unchanged because inner's x was local.",
                                        "The final print(x) at module level prints the global x."
                                    ]
                                },
                                {
                                    description: "Nested function reading outer variable without assignment",
                                    code: `def outer():
    message = "Hello"
    def inner():
        print(message)  # reads from enclosing scope
    inner()

outer()  # prints Hello`,
                                    explanations: [
                                        "inner() does not assign to message, so it reads from the enclosing scope.",
                                        "This is the simplest form of closure-like behavior, but inner is not a closure yet because it's not returned or passed outside."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Demonstrating UnboundLocalError when reading before assignment",
                                codeExamples: [
                                    {
                                        description: "Incorrect usage causing UnboundLocalError",
                                        code: `def outer():
    x = 10
    def inner():
        print(x)   # tries to read x, but x is local due to later assignment
        x = 20     # makes x local to inner
    inner()

outer()`,
                                        explanations: [
                                            "Because inner() contains an assignment to x, Python treats x as local throughout the entire inner function.",
                                            "The first print(x) attempts to read the local x before it has been assigned, causing UnboundLocalError.",
                                            "This is a common pitfall when a nested function tries to both read and write an outer variable."
                                        ]
                                    },
                                    {
                                        description: "Corrected version using nonlocal",
                                        code: `def outer():
    x = 10
    def inner():
        nonlocal x   # declare x as from enclosing scope
        print(x)     # reads outer x: 10
        x = 20       # modifies outer x
    inner()
    print(x)         # now prints 20

outer()`,
                                        explanations: [
                                            "The nonlocal declaration tells Python that x refers to the variable in the nearest enclosing function scope.",
                                            "Now print(x) reads outer x (10), and assignment modifies that same x.",
                                            "After inner() returns, outer's x has been changed to 20."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `10
20`,
                                    explanations: [
                                        "First print inside inner shows 10.",
                                        "After inner completes, outer prints 20."
                                    ]
                                },
                                explanations: [
                                    "This example illustrates the need for nonlocal when modifying outer variables from a nested function.",
                                    "It also shows the UnboundLocalError caused by implicit local declaration."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Writing helper functions inside a larger function to keep code organized and avoid polluting global namespace.",
                            "Implementing recursive algorithms with an inner function to carry additional parameters.",
                            "Creating functions that need to access configuration variables from an enclosing setup function.",
                            "Using nested functions to create closures that remember context for callbacks."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "UnboundLocalError due to assignment in nested function",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def outer():
    count = 0
    def increment():
        count += 1  # tries to modify outer count, but count is local to increment
    increment()
    return count

print(outer())  # UnboundLocalError`,
                                        explanations: [
                                            "count += 1 is equivalent to count = count + 1, which reads count, then assigns to count.",
                                            "Since there's an assignment to count, Python makes count local to increment.",
                                            "The read of count fails because local count has not been assigned yet.",
                                            "The error is UnboundLocalError: local variable 'count' referenced before assignment."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def outer():
    count = 0
    def increment():
        nonlocal count
        count += 1
    increment()
    return count

print(outer())  # 1`,
                                        explanations: [
                                            "The nonlocal declaration makes count refer to outer's count.",
                                            "Now count += 1 reads and modifies the outer variable correctly.",
                                            "Result is 1."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "When a nested function modifies an outer variable, always use nonlocal (or avoid modification by using mutable objects like lists).",
                                    "The error occurs at runtime, not at definition time."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Naming and binding - https://docs.python.org/3/reference/executionmodel.html#naming-and-binding",
                            "Python Official Documentation - Resolution of names - https://docs.python.org/3/reference/executionmodel.html#resolution-of-names",
                            "Python Official Documentation - The nonlocal statement - https://docs.python.org/3/reference/simple_stmts.html#the-nonlocal-statement",
                            "Real Python - Python Scope & the LEGB Rule - https://realpython.com/python-scope-legb-rule/"
                        ]
                    }
                ]
            },
            {
                title: "Creating Closures: Capturing Free Variables",
                definitions: [
                    "A closure is formed when a nested function references variables from its enclosing scope and is returned or passed as an object to the outside world, thereby retaining access to those variables even after the enclosing function has finished executing.",
                    "Technically, when a nested function accesses a variable from an enclosing function, Python creates a 'cell' object for that variable and stores it in the nested function's __closure__ attribute. The nested function becomes a closure when it is returned or otherwise escapes its defining scope. The __closure__ tuple contains cell objects for each free variable.",
                    "A closure is like a function with a memory. The inner function remembers the values from the outer function even after the outer function is gone. You can call the inner function later and it still knows those values."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic closure: outer function returns inner function",
                                    code: `def make_multiplier(factor):
    # factor is a free variable for the inner function
    def multiplier(x):
        return x * factor
    return multiplier  # returning the inner function creates a closure

# Create two different closures
double = make_multiplier(2)
triple = make_multiplier(3)

print(double(5))  # 10
print(triple(5))  # 15`,
                                    explanations: [
                                        "make_multiplier defines an inner function multiplier that references factor.",
                                        "When make_multiplier returns multiplier, the inner function retains a reference to factor even though the outer function has ended.",
                                        "Each call to make_multiplier creates a new closure with its own factor value.",
                                        "The returned function can be called later, and it uses the remembered factor."
                                    ]
                                },
                                {
                                    description: "Inspecting __closure__",
                                    code: `def make_adder(n):
    def adder(x):
        return x + n
    return adder

add5 = make_adder(5)
print(add5.__closure__)          # (<cell at 0x...: int object at 0x...>,)
print(add5.__closure__[0].cell_contents)  # 5`,
                                    explanations: [
                                        "The __closure__ attribute is a tuple of cell objects.",
                                        "Each cell holds a reference to a free variable (n in this case).",
                                        "cell_contents retrieves the current value.",
                                        "This demonstrates that the closure indeed stores the variable."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Closure with mutable state via list (avoid nonlocal)",
                                codeExamples: [
                                    {
                                        description: "Counter using closure and list",
                                        code: `def make_counter():
    count = [0]  # use a list to hold mutable state
    def counter():
        count[0] += 1
        return count[0]
    return counter

c1 = make_counter()
c2 = make_counter()
print(c1())  # 1
print(c1())  # 2
print(c2())  # 1 (independent)`,
                                        explanations: [
                                            "The outer function defines a list count = [0].",
                                            "The inner function counter modifies count[0] without rebinding count, so no nonlocal needed.",
                                            "Each call to make_counter creates a new list, so c1 and c2 have independent state.",
                                            "This pattern avoids the nonlocal keyword and is a common workaround."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `1
2
1`,
                                    explanations: [
                                        "c1 increments its own list element to 1, then 2.",
                                        "c2 has a separate list, so starts at 1."
                                    ]
                                },
                                explanations: [
                                    "This example shows how to maintain state in a closure without nonlocal.",
                                    "It leverages the fact that lists are mutable."
                                ]
                            },
                            {
                                description: "Loop variable capture pitfall",
                                codeExamples: [
                                    {
                                        description: "Closures created in a loop capturing loop variable",
                                        code: `def make_functions():
    funcs = []
    for i in range(3):
        def f():
            return i
        funcs.append(f)
    return funcs

funcs = make_functions()
print([f() for f in funcs])  # [2, 2, 2] not [0,1,2]`,
                                        explanations: [
                                            "The variable i is shared across all closures because it is the same variable in the enclosing scope (make_functions).",
                                            "By the time the closures are called, the loop has finished and i is 2.",
                                            "All closures see the final value of i."
                                        ]
                                    },
                                    {
                                        description: "Fix by binding i as a default argument",
                                        code: `def make_functions_fixed():
    funcs = []
    for i in range(3):
        def f(i=i):  # bind current i as default
            return i
        funcs.append(f)
    return funcs

funcs = make_functions_fixed()
print([f() for f in funcs])  # [0, 1, 2]`,
                                        explanations: [
                                            "Using i=i as a default parameter captures the current value of i at function definition time.",
                                            "Each closure now has its own default value, independent of loop variable.",
                                            "This is a common fix for loop variable capture."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `[2, 2, 2]`,
                                    explanations: [
                                        "Demonstrates the pitfall.",
                                        "The corrected version would output [0,1,2]."
                                    ]
                                },
                                explanations: [
                                    "Closures capture variables by reference, not by value.",
                                    "In loops, be careful; use default arguments or factory function to capture current value."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Creating a function that multiplies numbers by a fixed factor (e.g., double, triple) using make_multiplier.",
                            "Implementing decorators that need to remember the original function and any arguments.",
                            "Building a caching function that stores results in a closure's private dictionary.",
                            "Creating callback functions for GUI events that need access to loop indices or other context.",
                            "Writing function factories for configuration-dependent behaviors, such as logging with different levels."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Trying to modify a free variable without nonlocal",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def make_accumulator():
    total = 0
    def add(x):
        total += x  # attempts to modify free variable
        return total
    return add

acc = make_accumulator()
print(acc(5))  # UnboundLocalError`,
                                        explanations: [
                                            "total += x is equivalent to total = total + x, which assigns to total.",
                                            "Since there's an assignment, total is treated as local to add.",
                                            "Reading total before assignment causes UnboundLocalError."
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
                                            "Now total += x correctly modifies the outer variable.",
                                            "State is preserved between calls."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always use nonlocal when you need to reassign a free variable inside the closure.",
                                    "If only mutating (like list append), no nonlocal needed."
                                ]
                            },
                            {
                                description: "Memory leak due to many closures retaining large objects",
                                codeExamples: [
                                    {
                                        description: "Incorrect pattern: creating many closures in a loop and storing them",
                                        code: `def create_closures():
    closures = []
    for i in range(100000):
        large_data = [0] * 10000  # large object
        def f():
            return large_data[0]
        closures.append(f)  # each closure retains large_data
    return closures

cls = create_closures()  # may use excessive memory`,
                                        explanations: [
                                            "Each closure captures large_data, keeping it alive even though only the first element is used.",
                                            "Storing 100,000 closures each with a list of 10,000 integers consumes massive memory.",
                                            "This can lead to memory leaks or performance degradation."
                                        ]
                                    },
                                    {
                                        description: "Correct: avoid capturing large objects unnecessarily",
                                        code: `def create_closures_efficient():
    closures = []
    for i in range(100000):
        value = i  # only capture what's needed
        def f(val=value):
            return val
        closures.append(f)
    return closures

cls = create_closures_efficient()  # memory efficient`,
                                        explanations: [
                                            "Only the necessary value (i) is captured as a default argument.",
                                            "No large objects are retained.",
                                            "If large data needed, consider storing references outside closures or using weakref."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Closures keep the entire enclosing scope alive, not just the variables they reference.",
                                    "Be mindful of what is captured; avoid capturing large temporary objects if not needed.",
                                    "Use default arguments to capture specific values instead of the entire scope."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Function definitions - https://docs.python.org/3/reference/compound_stmts.html#function-definitions",
                            "Python Official Documentation - Data model (callable types) - https://docs.python.org/3/reference/datamodel.html#callable-types",
                            "Python Official Documentation - The nonlocal statement - https://docs.python.org/3/reference/simple_stmts.html#the-nonlocal-statement",
                            "Real Python - Python Closures - https://realpython.com/python-closure/"
                        ]
                    }
                ]
            },
            {
                title: "The nonlocal Keyword and Stateful Closures",
                definitions: [
                    "The nonlocal keyword is used inside a nested function to declare that a variable refers to a variable in the nearest enclosing function scope, allowing the nested function to rebind that variable. Stateful closures are closures that maintain and update their internal state across multiple calls.",
                    "Technically, nonlocal is a statement that affects name binding. It causes the named variable to be looked up in the nearest enclosing function scope (not global) and any assignment to that variable inside the nested function will modify that outer variable. Without nonlocal, assignment would create a new local variable. Stateful closures use nonlocal (or mutable containers) to preserve state between invocations.",
                    "The nonlocal keyword is like saying 'I want to change the variable from the outer function, not create a new one inside me.' This allows a closure to remember and update its own private counter, accumulator, or other state."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Using nonlocal for a counter",
                                    code: `def make_counter():
    count = 0
    def increment():
        nonlocal count
        count += 1
        return count
    return increment

counter = make_counter()
print(counter())  # 1
print(counter())  # 2
print(counter())  # 3`,
                                    explanations: [
                                        "count is a free variable for increment.",
                                        "nonlocal count allows increment to rebind count to a new value.",
                                        "Each call updates and returns the new count.",
                                        "State persists across calls."
                                    ]
                                },
                                {
                                    description: "nonlocal with multiple variables",
                                    code: `def make_tracker():
    total = 0
    count = 0
    def add_and_track(x):
        nonlocal total, count
        total += x
        count += 1
        return total / count  # average
    return add_and_track

avg = make_tracker()
print(avg(10))  # 10.0
print(avg(20))  # 15.0`,
                                    explanations: [
                                        "Two free variables, total and count, are modified.",
                                        "The nonlocal statement lists both.",
                                        "The closure computes a running average."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Stateful closure that filters out duplicates",
                                codeExamples: [
                                    {
                                        description: "Using nonlocal to maintain a set of seen values",
                                        code: `def make_unique_filter():
    seen = set()
    def filter_unique(x):
        nonlocal seen
        if x not in seen:
            seen.add(x)
            return True
        return False
    return filter_unique

is_new = make_unique_filter()
print(is_new(1))  # True
print(is_new(2))  # True
print(is_new(1))  # False
print(is_new(3))  # True`,
                                        explanations: [
                                            "seen is a set stored in the closure.",
                                            "filter_unique uses nonlocal to modify the set (though adding to a set does not require nonlocal because it's mutation, but here we reassign seen? Actually seen.add() is mutation, nonlocal not strictly needed; but if we did seen = seen | {x} we would need nonlocal. This example uses mutation, so nonlocal is not required, but we can still include it for clarity that seen is from enclosing scope.",
                                            "The closure remembers which values have been seen.",
                                            "It returns True only for first occurrence."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `True
True
False
True`,
                                    explanations: [
                                        "1 and 2 are new, so True.",
                                        "Second 1 is duplicate, False.",
                                        "3 is new, True."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates stateful closure without rebinding the variable, but nonlocal can still be used to document intent.",
                                    "If we were to reassign seen, nonlocal would be necessary."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Implementing a counter or accumulator for statistical calculations (running average, variance).",
                            "Creating a memoization function that caches results using a mutable dictionary.",
                            "Building a debounce or throttle function that tracks the last call time.",
                            "Writing a parser that maintains state across tokens (e.g., line number, indentation level).",
                            "Designing a resource manager that keeps track of open/closed state."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using nonlocal at module level",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `x = 5
def f():
    nonlocal x  # SyntaxError: no binding for nonlocal 'x' found`,
                                        explanations: [
                                            "nonlocal can only be used inside nested functions.",
                                            "At module level or inside a top-level function that is not nested, there is no enclosing function scope.",
                                            "This raises SyntaxError at compile time."
                                        ]
                                    },
                                    {
                                        description: "Correct: use global for module-level variable",
                                        code: `x = 5
def f():
    global x
    x = 10
f()
print(x)  # 10`,
                                        explanations: [
                                            "global is used for module-level variables.",
                                            "It modifies the global x."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Understand the difference between global and nonlocal.",
                                    "nonlocal is only for variables in enclosing function scopes."
                                ]
                            },
                            {
                                description: "nonlocal variable not defined in any enclosing function scope",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def outer():
    def inner():
        nonlocal y  # SyntaxError: no binding for nonlocal 'y' found
        y = 5
    inner()
outer()`,
                                        explanations: [
                                            "y does not exist in any enclosing function scope before the nonlocal declaration.",
                                            "The nonlocal statement requires the variable to already exist in an enclosing function scope.",
                                            "This is a compile-time error."
                                        ]
                                    },
                                    {
                                        description: "Correct: define y in outer first",
                                        code: `def outer():
    y = 0
    def inner():
        nonlocal y
        y = 5
    inner()
    print(y)  # 5
outer()`,
                                        explanations: [
                                            "y is defined in outer, so nonlocal can bind to it.",
                                            "inner modifies outer's y."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Ensure the variable exists in an enclosing function scope before using nonlocal.",
                                    "If you need a new variable, define it in the outer function."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - The nonlocal statement - https://docs.python.org/3/reference/simple_stmts.html#the-nonlocal-statement",
                            "Python Official Documentation - Execution model (Naming and binding) - https://docs.python.org/3/reference/executionmodel.html#naming-and-binding",
                            "Real Python - Python Closures and the nonlocal Keyword - https://realpython.com/python-closure/",
                            "PEP 3104 - Access to Names in Outer Scopes - https://peps.python.org/pep-3104/"
                        ]
                    }
                ]
            },
            {
                title: "Practical Applications: Decorators and Beyond",
                definitions: [
                    "Closures are widely used in Python to implement decorators, which are functions that modify or enhance other functions. They also find use in callbacks, memoization, and function factories.",
                    "A decorator is a callable that takes a function as an argument and returns a new function (often a closure) that wraps the original function. The closure typically adds behavior before and/or after the original function call, and may also manage state or access to the original function and its arguments.",
                    "Decorators are like stickers you put on a function to change what it does. Under the hood, a decorator is a closure that wraps the original function, so it can add extra steps before or after calling it, all while remembering the original function and any special settings."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Simple function decorator using closure",
                                    code: `import functools

def logger(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__} with args={args}, kwargs={kwargs}")
        result = func(*args, **kwargs)
        print(f"{func.__name__} returned {result}")
        return result
    return wrapper

@logger
def add(a, b):
    """Return sum of two numbers."""
    return a + b

print(add(3, 4))`,
                                    explanations: [
                                        "logger is a decorator function that takes func and returns wrapper.",
                                        "wrapper is a closure that captures func (free variable).",
                                        "The @logger line is equivalent to add = logger(add).",
                                        "functools.wraps preserves metadata of add.",
                                        "When add is called, wrapper prints before/after messages and calls the original func."
                                    ]
                                },
                                {
                                    description: "Decorator factory with arguments",
                                    code: `import functools

def repeat(times):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(3)
def greet(name):
    print(f"Hello, {name}!")

greet("Alice")`,
                                    explanations: [
                                        "repeat is a decorator factory that takes times and returns a decorator.",
                                        "The returned decorator takes func and returns wrapper.",
                                        "wrapper calls func times times.",
                                        "The closure captures both times and func.",
                                        "This allows parameterized decorators."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Memoization decorator using closure with cache dictionary",
                                codeExamples: [
                                    {
                                        description: "Caching results of expensive function",
                                        code: `import functools

def memoize(func):
    cache = {}
    @functools.wraps(func)
    def wrapper(*args):
        if args in cache:
            print("Cache hit")
            return cache[args]
        print("Cache miss")
        result = func(*args)
        cache[args] = result
        return result
    return wrapper

@memoize
def fibonacci(n):
    if n < 2:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

print(fibonacci(10))
print(fibonacci(10))  # cache hit`,
                                        explanations: [
                                            "memoize is a decorator that creates a cache dictionary in its closure.",
                                            "wrapper checks if args are in cache; if yes, returns cached result.",
                                            "On cache miss, it calls the original function, stores result, and returns it.",
                                            "The closure retains cache across calls.",
                                            "Recursive calls also benefit from cache, speeding up Fibonacci."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Cache miss
Cache miss
... (many misses)
55
Cache hit
55`,
                                    explanations: [
                                        "First call to fibonacci(10) results in many cache misses for intermediate values.",
                                        "Second call immediately hits the cache for (10) and prints 'Cache hit'.",
                                        "Output simplified; actual many lines."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates a stateful closure used as a cache.",
                                    "It improves performance significantly for recursive functions."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Using @app.route in Flask to associate a function with a URL (decorator registers function).",
                            "Implementing @login_required to check authentication before executing a view.",
                            "Writing @timing decorator to measure function execution time.",
                            "Creating @retry decorator that retries a function on failure.",
                            "Using @property to define getters/setters in classes, which internally uses descriptors but similar concept."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting functools.wraps, losing original metadata",
                                codeExamples: [
                                    {
                                        description: "Incorrect: no wraps",
                                        code: `def my_decorator(func):
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper

@my_decorator
def greet():
    """Say hello."""
    print("Hello")

print(greet.__name__)  # wrapper
print(greet.__doc__)   # None`,
                                        explanations: [
                                            "Without functools.wraps, the wrapper function's name and docstring replace the original's.",
                                            "This can break introspection, documentation tools, and debugging."
                                        ]
                                    },
                                    {
                                        description: "Correct: use functools.wraps",
                                        code: `import functools

def my_decorator(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper

@my_decorator
def greet():
    """Say hello."""
    print("Hello")

print(greet.__name__)  # greet
print(greet.__doc__)   # Say hello.`,
                                        explanations: [
                                            "functools.wraps copies the original function's metadata to the wrapper.",
                                            "Now introspection works correctly."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always use functools.wraps in decorators.",
                                    "It preserves important attributes like __name__, __doc__, __module__, etc."
                                ]
                            },
                            {
                                description: "Decorator factory with wrong argument handling",
                                codeExamples: [
                                    {
                                        description: "Incorrect: no factory, trying to pass arguments directly",
                                        code: `def repeat(func, times):
    def wrapper(*args, **kwargs):
        for _ in range(times):
            func(*args, **kwargs)
    return wrapper

@repeat(3)  # TypeError: repeat() missing 1 required positional argument: 'times'
def greet():
    print("Hello")`,
                                        explanations: [
                                            "The decorator expects two arguments (func and times) but @repeat(3) passes only 3, and Python tries to call repeat(3) which missing func.",
                                            "This fails because repeat is not a decorator factory; it's a decorator that needs both func and times."
                                        ]
                                    },
                                    {
                                        description: "Correct: implement as decorator factory",
                                        code: `def repeat(times):
    def decorator(func):
        def wrapper(*args, **kwargs):
            for _ in range(times):
                func(*args, **kwargs)
        return wrapper
    return decorator

@repeat(3)
def greet():
    print("Hello")

greet()  # prints Hello three times`,
                                        explanations: [
                                            "repeat is now a factory: it takes times and returns a decorator.",
                                            "The returned decorator takes func and returns wrapper.",
                                            "The usage @repeat(3) works correctly."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "When a decorator needs arguments, always implement it as a factory function.",
                                    "The outer function receives the arguments and returns the actual decorator."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Function definitions (Decorators) - https://docs.python.org/3/reference/compound_stmts.html#function-definitions",
                            "Python Official Documentation - functools.wraps - https://docs.python.org/3/library/functools.html#functools.wraps",
                            "PEP 318 - Decorators for Functions and Methods - https://peps.python.org/pep-0318/",
                            "Real Python - Primer on Python Decorators - https://realpython.com/primer-on-python-decorators/"
                        ]
                    }
                ]
            }
        ]
    }
]