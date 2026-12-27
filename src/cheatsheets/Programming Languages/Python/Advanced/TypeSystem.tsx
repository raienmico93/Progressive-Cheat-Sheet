import { type Components } from "../../../../components/Documentation"

export const PythonTypeSystem: Components[] = [
    {
        title: "Python Type System",
        definitions: [
            "The Python type system is a set of rules and mechanisms that govern how data types are defined, used, checked, and enforced in the Python programming language.",
            "Technically, Python uses a dynamic, strong, duck-typed type system with optional static type checking via type hints introduced in PEP 484 and refined in later PEPs. Types are associated with values at runtime, not variables, and type errors are raised when operations are not supported by the object's runtime type.",
            "Think of Python's type system as a set of labels attached to pieces of data (numbers, text, lists, etc.) that Python uses to decide what operations are allowed. Python checks these labels while the program is running, not before, and it's flexible—you don't have to declare types upfront, but you can add hints to help tools catch mistakes."
        ]
    },
    {
        title: "Dynamic Typing and Runtime Type System",
        definitions: [
            "Dynamic typing means that the type of a variable is determined at runtime when a value is assigned, and the same variable can hold values of different types over its lifetime.",
            "Technically, in Python, names are bound to objects, and every object has a type stored in its header (accessible via type(obj)). The variable itself has no type; type checking occurs when an operation is performed on the object, raising TypeError if the operation is not supported by that object's type.",
            "Imagine variables as labels you can stick on any box. The box (the value) knows what's inside (its type), not the label. You can move the label to a different box at any time, and Python will only complain if you try to do something the box can't do, like adding text and numbers."
        ],
        lists: [
            {
                title: "Runtime Type Determination",
                definitions: [
                    "The process by which the Python interpreter checks the type of an object at the moment an operation is executed.",
                    "At runtime, the interpreter fetches the object's type and looks up the method corresponding to the operation (e.g., __add__). If the method exists and returns a result, the operation succeeds; otherwise, TypeError is raised.",
                    "When you run your code, Python looks at each piece of data right before using it. If you try to do something the data doesn't support, Python stops and tells you the type error."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Demonstrating dynamic typing and runtime type check",
                            code: `# Variable changes type at runtime
x = 10          # int
print(type(x))  # <class 'int'>
x = "hello"     # str
print(type(x))  # <class 'str'>

# Operation checked at runtime
result = x + 5  # TypeError: can only concatenate str (not "int") to str`,
                            explanations: [
                                "x is first bound to an integer object, then to a string object; type(x) shows the current object's type.",
                                "The addition operation fails at runtime because the string object does not support addition with an integer.",
                                "No error occurs before execution because the interpreter does not pre-check types."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Dynamic typing in a function that can handle multiple types",
                        codeExamples: [
                            {
                                description: "Function that adds two values using dynamic typing",
                                code: `def add(a, b):
    # This function works for any types that support '+'
    return a + b

print(add(3, 5))        # 8
print(add("a", "b"))    # "ab"
print(add([1], [2]))    # [1, 2]
# print(add(3, "a"))    # TypeError`,
                                explanations: [
                                    "The function add does not specify parameter types.",
                                    "It works with int, str, list because each implements __add__.",
                                    "Calling add(3, 'a') fails at runtime because int.__add__ does not accept str."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `8
ab
[1, 2]`,
                            explanations: [
                                "Each call produces a result appropriate for the operand types.",
                                "The third call concatenates two lists.",
                                "The commented-out call would raise TypeError if uncommented."
                            ]
                        },
                        explanations: [
                            "This example shows how dynamic typing enables a single function to work with multiple types.",
                            "It also highlights the risk: passing incompatible types results in a runtime error.",
                            "The function's behavior depends entirely on the runtime types of a and b."
                        ]
                    }
                ],
                commonCases: [
                    "Using dynamic typing for rapid prototyping and scripting.",
                    "Writing functions that rely on duck typing to accept any compatible object.",
                    "Debugging runtime TypeError when unexpected types are passed to functions."
                ]
            },
            {
                title: "Duck Typing",
                definitions: [
                    "Duck typing is a programming style where an object's suitability is determined by the presence of certain methods and properties, rather than by the object's type or class hierarchy.",
                    "Technically, duck typing means that if an object implements the required interface (i.e., the specific methods and attributes expected by a function or context), it can be used regardless of its actual class. This is enforced at runtime through attribute lookup and method binding.",
                    "If something looks like a duck, swims like a duck, and quacks like a duck, then it's probably a duck. In Python, if an object has the methods you need, you can use it, no matter what type it officially is."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Duck typing with a function expecting a file-like object",
                            code: `def read_data(source):
    # Expects source to have a read() method
    return source.read()

class FileSource:
    def read(self):
        return "data from file"

class SocketSource:
    def read(self):
        return "data from socket"

print(read_data(FileSource()))
print(read_data(SocketSource()))`,
                            explanations: [
                                "The function read_data only calls source.read().",
                                "Both FileSource and SocketSource implement read(), so they are accepted.",
                                "No inheritance or interface declaration is required."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Duck typing with a custom object in a for loop",
                        codeExamples: [
                            {
                                description: "Making an iterable object that works with a for loop",
                                code: `class Countdown:
    def __init__(self, start):
        self.start = start
    def __iter__(self):
        return self
    def __next__(self):
        if self.start <= 0:
            raise StopIteration
        self.start -= 1
        return self.start + 1

for num in Countdown(3):
    print(num)`,
                                explanations: [
                                    "The Countdown class implements __iter__ and __next__.",
                                    "The for loop only requires these methods; it doesn't care about the class.",
                                    "This is duck typing: Countdown behaves like an iterator."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `3\n2\n1`,
                            explanations: [
                                "The for loop repeatedly calls __next__ until StopIteration is raised.",
                                "Values are printed in reverse order due to the implementation.",
                                "No type checking beyond method existence is performed."
                            ]
                        },
                        explanations: [
                            "Duck typing allows custom objects to integrate seamlessly with Python's iteration protocol.",
                            "This pattern is used throughout Python, e.g., in file handling, context managers, and sequence types.",
                            "It is a core principle behind Python's flexibility."
                        ]
                    }
                ],
                commonCases: [
                    "File-like objects: any object with read(), write(), close() can be used where a file is expected.",
                    "Iterables: custom classes implementing __iter__ and __next__ work with for loops and comprehensions.",
                    "Context managers: objects with __enter__ and __exit__ used in with statements."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "TypeError when performing unsupported operations",
                        codeExamples: [
                            {
                                description: "Incorrect: adding int and str",
                                code: `age = 25
message = "I am " + age + " years old"
print(message)`,
                                explanations: [
                                    "The + operator is not defined for str and int.",
                                    "This raises TypeError: can only concatenate str (not 'int') to str.",
                                    "The error occurs at runtime, not during parsing."
                                ]
                            },
                            {
                                description: "Corrected: converting int to str before concatenation",
                                code: `age = 25
message = "I am " + str(age) + " years old"
print(message)`,
                                explanations: [
                                    "Using str(age) converts the integer to a string.",
                                    "Now both operands are str, so concatenation succeeds.",
                                    "The output is 'I am 25 years old'."
                                ]
                            }
                        ],
                        explanations: [
                            "Python's strong typing prevents implicit type conversion in many cases.",
                            "Explicit conversion or using f-strings (f'I am {age} years old') avoids the error.",
                            "Static type checkers would flag this at development time if type hints are used."
                        ]
                    },
                    {
                        description: "AttributeError when using duck typing with missing methods",
                        codeExamples: [
                            {
                                description: "Incorrect: passing an object without required method",
                                code: `def process(data):
    return data.process()

process("hello")`,
                                explanations: [
                                    "The str object does not have a process() method.",
                                    "This raises AttributeError: 'str' object has no attribute 'process'.",
                                    "The error occurs at runtime when the attribute is accessed."
                                ]
                            },
                            {
                                description: "Corrected: ensuring object has the method or using isinstance",
                                code: `def process(data):
    if hasattr(data, 'process'):
        return data.process()
    else:
        raise TypeError("Object must have process() method")

process("hello")`,
                                explanations: [
                                    "hasattr checks for the presence of the method before calling.",
                                    "A clear TypeError is raised with a descriptive message.",
                                    "Alternatively, using protocols (PEP 544) with static type checking would catch this early."
                                ]
                            }
                        ],
                        explanations: [
                            "Duck typing relies on runtime attribute lookup; missing attributes cause AttributeError.",
                            "Explicit checks or type hints with protocols can prevent such errors.",
                            "The second example improves error reporting but adds runtime overhead."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Python Official Documentation - Data model - https://docs.python.org/3/reference/datamodel.html",
                    "Python Official Documentation - Built-in Types - https://docs.python.org/3/library/stdtypes.html",
                    "PEP 484 – Type Hints - https://peps.python.org/pep-0484/",
                    "Python Glossary - duck-typing - https://docs.python.org/3/glossary.html#term-duck-typing"
                ]
            }
        ]
    },
    {
        title: "Type Hints and Annotations",
        definitions: [
            "Type hints are optional annotations that specify the expected types of variables, function parameters, and return values, introduced in Python 3.5 via PEP 484.",
            "Technically, type hints are metadata attached to functions, variables, and attributes using the annotation syntax. They do not affect runtime behavior but can be accessed via __annotations__ and are used by static type checkers, IDEs, and documentation tools.",
            "Type hints are like adding labels to your code saying 'this variable should be an integer' or 'this function returns a string'. Python ignores these labels when running your program, but tools can read them to help you spot mistakes before you run the code."
        ],
        lists: [
            {
                title: "Function Annotations",
                definitions: [
                    "Function annotations are syntax to specify the types of parameters and the return value in a function definition.",
                    "Technically, function annotations are stored in the function's __annotations__ attribute as a dictionary mapping parameter names to type expressions. They are evaluated at function definition time in Python versions before 3.10 (unless using from __future__ import annotations), after which they are stored as strings.",
                    "You can write a function like def greet(name: str) -> str: to say that name should be a string and the function returns a string. This doesn't enforce anything at runtime, but helps tools and readers understand the function's contract."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic function annotation syntax",
                            code: `def add(a: int, b: int) -> int:
    return a + b`,
                            explanations: [
                                "Parameters a and b are annotated with int.",
                                "Return type is annotated with -> int.",
                                "These annotations are stored in add.__annotations__ = {'a': int, 'b': int, 'return': int}."
                            ]
                        },
                        {
                            description: "Annotations with default values and complex types",
                            code: `from typing import List, Optional

def process_items(items: List[str], limit: Optional[int] = None) -> List[str]:
    if limit is None:
        return items
    return items[:limit]`,
                            explanations: [
                                "items is a list of strings using typing.List.",
                                "limit is an optional integer (None allowed) with a default value.",
                                "Return type is a list of strings.",
                                "Note: Python 3.9+ allows list[str] directly."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using function annotations with mypy static checking",
                        codeExamples: [
                            {
                                description: "Function with type hints that mypy can check",
                                code: `def greet(name: str) -> str:
    return "Hello, " + name

# mypy would flag the following line if uncommented:
# result: int = greet("Alice")   # error: Incompatible types in assignment`,
                                explanations: [
                                    "The function greet expects a str and returns a str.",
                                    "Assigning the result to an int variable would be a type error detected by mypy.",
                                    "Running the code normally would not raise any error because types are not enforced at runtime."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `No runtime output; mypy reports:
error: Incompatible types in assignment (expression has type "str", variable has type "int")`,
                            explanations: [
                                "The output shown is from running mypy on the file.",
                                "The actual Python script would run without error if the incorrect line is commented or removed.",
                                "This demonstrates how static checking catches errors before execution."
                            ]
                        },
                        explanations: [
                            "Function annotations are most beneficial when combined with a type checker.",
                            "They serve as a contract that tools can verify.",
                            "Without checking, they are purely informational."
                        ]
                    }
                ],
                commonCases: [
                    "Documenting APIs and library functions for users.",
                    "Enabling type checking in large codebases to prevent type-related bugs.",
                    "Improving IDE support: autocompletion, parameter info, and refactoring."
                ]
            },
            {
                title: "Variable Annotations",
                definitions: [
                    "Variable annotations allow specifying the type of a variable without initializing it or by adding a comment-like syntax.",
                    "Technically, variable annotations are stored in the module or class __annotations__ dictionary (if at module/class level) or are not stored for local variables (except in function __annotations__ for parameters). They use the syntax variable: type.",
                    "You can write name: str to say that name should be a string. This is especially useful for global variables, class attributes, or when a variable is initialized later."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Variable annotation at module/class level",
                            code: `class User:
    name: str
    age: int

    def __init__(self, name: str, age: int) -> None:
        self.name = name
        self.age = age`,
                            explanations: [
                                "Class attributes name and age are annotated without initialization.",
                                "They are stored in User.__annotations__.",
                                "Instance variables are annotated in the __init__ via self.name: str, but that syntax is not stored; use comments or class-level annotations."
                            ]
                        },
                        {
                            description: "Annotating a variable at module level",
                            code: `count: int = 0
names: list[str] = []`,
                            explanations: [
                                "count is annotated as int and initialized to 0.",
                                "names uses the built-in generic syntax (Python 3.9+) to indicate a list of strings.",
                                "These annotations are stored in the module's __annotations__."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Class with annotated attributes and static checking",
                        codeExamples: [
                            {
                                description: "Defining a class with type-annotated attributes",
                                code: `class Point:
    x: float
    y: float
    label: str = "origin"

    def __init__(self, x: float, y: float) -> None:
        self.x = x
        self.y = y

p = Point(1.5, 2.5)
print(p.label)`,
                                explanations: [
                                    "x and y are annotated as float and assigned in __init__.",
                                    "label has a default value and type annotation.",
                                    "p.label prints 'origin'.",
                                    "Static checkers can verify that x and y are floats."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `origin`,
                            explanations: [
                                "The label attribute is initialized to 'origin' at class definition.",
                                "The __init__ method sets x and y.",
                                "No type enforcement occurs, but tools can check."
                            ]
                        },
                        explanations: [
                            "Variable annotations help document the structure of classes.",
                            "They enable static analysis to verify attribute usage.",
                            "They are especially useful in dataclasses and attrs."
                        ]
                    }
                ],
                commonCases: [
                    "Declaring class attributes in models (e.g., Django models, SQLAlchemy).",
                    "Typing instance variables in __init__ using comments or class-level annotations.",
                    "Providing module-level configuration variables with types."
                ]
            },
            {
                title: "The typing Module Basic Types",
                definitions: [
                    "The typing module provides a set of special types and type constructors to express more complex type relationships, such as lists, dictionaries, unions, optional, callables, and more.",
                    "Technically, typing includes generic versions of built-in collections, special forms like Union, Optional, Any, Callable, TypeVar, and protocols. These are used in annotations and understood by static type checkers.",
                    "The typing module gives you words to describe types more precisely: 'a list of numbers', 'a dictionary with string keys and integer values', 'a function that takes a string and returns a boolean', etc. These descriptions help tools understand your code better."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Using common typing constructs",
                            code: `from typing import List, Dict, Optional, Callable, Any

def process(data: List[int], config: Dict[str, Any]) -> Optional[str]:
    if data and config.get('name'):
        return config['name']
    return None

handler: Callable[[int, int], int] = lambda x, y: x + y`,
                            explanations: [
                                "List[int] indicates a list of integers.",
                                "Dict[str, Any] indicates a dictionary with string keys and any values.",
                                "Optional[str] means the function returns either a string or None.",
                                "Callable[[int, int], int] describes a function taking two ints and returning an int.",
                                "Any disables type checking for that value."
                            ]
                        },
                        {
                            description: "Using built-in generics (Python 3.9+)",
                            code: `def get_scores() -> list[float]:
    return [95.5, 87.0, 76.5]

def get_mapping() -> dict[str, int]:
    return {'a': 1, 'b': 2}`,
                            explanations: [
                                "Python 3.9+ allows using built-in collection types as generics.",
                                "list[float] is equivalent to typing.List[float].",
                                "This syntax is recommended for new code."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using typing in a function that processes user data",
                        codeExamples: [
                            {
                                description: "Function that accepts a list of user IDs and returns a dict of user info",
                                code: `from typing import List, Dict, Optional

def fetch_users(user_ids: List[int]) -> Dict[int, Dict[str, Optional[str]]]:
    # Simulate fetching from database
    result = {}
    for uid in user_ids:
        result[uid] = {'name': f'User{uid}', 'email': None}
    return result

users = fetch_users([1, 2, 3])
print(users[1]['name'])`,
                                explanations: [
                                    "The return type is a dictionary mapping int to a nested dict with string keys and optional string values.",
                                    "This precisely documents the data structure.",
                                    "Static checkers can verify that accessing users[1]['name'] yields Optional[str].",
                                    "The output prints 'User1'."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `User1`,
                            explanations: [
                                "The fetch_users function constructs the dictionary.",
                                "users[1] returns {'name': 'User1', 'email': None}.",
                                "Accessing ['name'] gives 'User1'."
                            ]
                        },
                        explanations: [
                            "Typing complex nested structures helps prevent mistakes like treating Optional[str] as always str.",
                            "It serves as documentation for the API.",
                            "Tools like mypy can catch potential NoneType errors."
                        ]
                    }
                ],
                commonCases: [
                    "Typing API responses and database models.",
                    "Defining callback functions with Callable.",
                    "Using Optional to indicate nullable fields.",
                    "Using Union to accept multiple input types."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Misunderstanding that type hints are enforced at runtime",
                        codeExamples: [
                            {
                                description: "Incorrect: assuming runtime type checking",
                                code: `def add(a: int, b: int) -> int:
    return a + b

result = add("hello", "world")
print(result)`,
                                explanations: [
                                    "Despite annotations, Python does not check types at runtime.",
                                    "The call add('hello', 'world') returns 'helloworld' because str + str works.",
                                    "No error is raised; the annotations are ignored."
                                ]
                            },
                            {
                                description: "Corrected: using runtime checks or static checking",
                                code: `def add(a: int, b: int) -> int:
    if not isinstance(a, int) or not isinstance(b, int):
        raise TypeError("Both arguments must be integers")
    return a + b

try:
    result = add("hello", "world")
except TypeError as e:
    print(e)`,
                                explanations: [
                                    "Adding isinstance checks enforces types at runtime.",
                                    "The try-except catches the TypeError and prints the message.",
                                    "Static type checking with mypy would also flag the original incorrect call without runtime overhead."
                                ]
                            }
                        ],
                        explanations: [
                            "Type hints are not enforced by the Python interpreter.",
                            "Runtime checks are necessary for actual enforcement, but they add overhead.",
                            "Static checkers are the preferred method to use type hints for error prevention."
                        ]
                    },
                    {
                        description: "Using deprecated typing aliases",
                        codeExamples: [
                            {
                                description: "Incorrect: using typing.List in Python 3.9+",
                                code: `from typing import List

def process(items: List[int]) -> List[int]:
    return items`,
                                explanations: [
                                    "typing.List is deprecated since Python 3.9 in favor of built-in list.",
                                    "It still works but is considered legacy and may be removed in future versions.",
                                    "Static checkers may issue deprecation warnings."
                                ]
                            },
                            {
                                description: "Corrected: using built-in generic",
                                code: `def process(items: list[int]) -> list[int]:
    return items`,
                                explanations: [
                                    "Using list[int] is the modern, recommended syntax.",
                                    "It works on Python 3.9+ and is cleaner.",
                                    "For older versions, keep using typing.List."
                                ]
                            }
                        ],
                        explanations: [
                            "Be aware of Python version when using type hint syntax.",
                            "PEP 585 introduced built-in generics; PEP 604 introduced union operator.",
                            "Use from __future__ import annotations to enable future behavior in older versions."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PEP 484 – Type Hints - https://peps.python.org/pep-0484/",
                    "PEP 585 – Type Hinting Generics In Standard Collections - https://peps.python.org/pep-0585/",
                    "PEP 604 – Allow writing union types as X | Y - https://peps.python.org/pep-0604/",
                    "Python typing module documentation - https://docs.python.org/3/library/typing.html",
                    "Mypy documentation - https://mypy.readthedocs.io/"
                ]
            }
        ]
    },
    {
        title: "Generics and Type Variables",
        definitions: [
            "Generics allow writing functions and classes that can work with any type while preserving type safety, using type variables to represent abstract types.",
            "Technically, generics are implemented using TypeVar to create a placeholder type that can be bound to a concrete type when the generic is instantiated. The typing module provides Generic base class to define generic classes, and generic functions are defined with type variables in their signature.",
            "Generics let you write a function like 'first item of a list' that works for a list of integers, strings, or any other type, and the type checker knows that if you pass a list of ints, you get an int back."
        ],
        lists: [
            {
                title: "Type Variables",
                definitions: [
                    "A TypeVar is a special construct that represents a type placeholder, used to create generic functions and classes.",
                    "Technically, TypeVar('T') creates a type variable that can be used in annotations. It can be unconstrained, constrained (bound to specific types), or bounded (upper bound). Type variables are resolved by static type checkers to infer the actual type based on usage.",
                    "Think of a TypeVar as a variable that stands for 'some type we don't know yet'. When you call a function with a specific type, the TypeVar gets replaced by that type for that call."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Defining and using a simple TypeVar",
                            code: `from typing import TypeVar, List

T = TypeVar('T')

def first(items: List[T]) -> T:
    return items[0]

num = first([1, 2, 3])   # T inferred as int
word = first(["a", "b"]) # T inferred as str`,
                            explanations: [
                                "T = TypeVar('T') creates a type variable named T.",
                                "The function first takes a list of T and returns T.",
                                "When called with List[int], T is bound to int, so num is int.",
                                "When called with List[str], T is str, so word is str."
                            ]
                        },
                        {
                            description: "Constrained TypeVar",
                            code: `from typing import TypeVar

T = TypeVar('T', int, float)  # T can only be int or float

def add(a: T, b: T) -> T:
    return a + b

print(add(1, 2))    # works, T=int
print(add(1.5, 2.5))# works, T=float
# add(1, "a")       # type checker error`,
                            explanations: [
                                "TypeVar with constraints restricts T to specified types.",
                                "Static checker ensures only int or float arguments are used.",
                                "This allows operations that are common to those types (like +)."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Generic function to swap two elements in a list",
                        codeExamples: [
                            {
                                description: "Swap function using TypeVar",
                                code: `from typing import TypeVar, List

T = TypeVar('T')

def swap(items: List[T], i: int, j: int) -> List[T]:
    items[i], items[j] = items[j], items[i]
    return items

str_list = swap(["a", "b", "c"], 0, 2)
int_list = swap([1, 2, 3], 0, 1)
print(str_list)
print(int_list)`,
                                explanations: [
                                    "The swap function works on lists of any type.",
                                    "TypeVar T ensures the list element type is preserved.",
                                    "Output: ['c', 'b', 'a'] and [2, 1, 3]."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `['c', 'b', 'a']
[2, 1, 3]`,
                            explanations: [
                                "The first call swaps 'a' and 'c', resulting in ['c', 'b', 'a'].",
                                "The second call swaps 1 and 2, resulting in [2, 1, 3].",
                                "The function works for both str and int lists without duplication."
                            ]
                        },
                        explanations: [
                            "This demonstrates the power of generics: one function, multiple types, type-safe.",
                            "Type checkers can infer that str_list is List[str] and int_list is List[int].",
                            "No runtime type information is used; the function relies on Python's dynamic nature."
                        ]
                    }
                ],
                commonCases: [
                    "Implementing container classes (e.g., Stack, Queue) that can hold any type.",
                    "Writing utility functions like get_first, get_last that preserve element type.",
                    "Creating reusable algorithms that operate on sequences regardless of element type."
                ]
            },
            {
                title: "Generic Classes",
                definitions: [
                    "A generic class is a class that is parameterized by one or more type variables, allowing instances to be specialized for particular types.",
                    "Technically, a generic class inherits from typing.Generic[T] where T is a TypeVar. The class can then use T in its method signatures and attribute annotations. Subscripting the class (e.g., Stack[int]) produces a specialized generic alias used for type checking.",
                    "You can define a class like Box that can hold any type of item. When you create Box[int](5), the type checker knows that the item inside is an int, and methods return the correct type."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Defining a generic Stack class",
                            code: `from typing import TypeVar, Generic, List, Optional

T = TypeVar('T')

class Stack(Generic[T]):
    def __init__(self) -> None:
        self._items: List[T] = []

    def push(self, item: T) -> None:
        self._items.append(item)

    def pop(self) -> Optional[T]:
        if self._items:
            return self._items.pop()
        return None

# Usage
int_stack = Stack[int]()
int_stack.push(1)
int_stack.push(2)
print(int_stack.pop())  # 2`,
                            explanations: [
                                "Stack inherits from Generic[T].",
                                "The internal list is List[T].",
                                "push accepts T and pop returns Optional[T].",
                                "Stack[int] creates a specialized type for int elements.",
                                "Static checkers ensure only ints are pushed."
                            ]
                        },
                        {
                            description: "Generic class with multiple type parameters",
                            code: `from typing import TypeVar, Generic, Dict

K = TypeVar('K')
V = TypeVar('V')

class Cache(Generic[K, V]):
    def __init__(self) -> None:
        self._data: Dict[K, V] = {}

    def set(self, key: K, value: V) -> None:
        self._data[key] = value

    def get(self, key: K) -> V:
        return self._data[key]

cache = Cache[str, int]()
cache.set("age", 30)
print(cache.get("age"))  # 30`,
                            explanations: [
                                "Cache is generic over K and V.",
                                "The dictionary maps K to V.",
                                "Cache[str, int] specializes to string keys and int values.",
                                "Type checker prevents setting a float as value."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using a generic class to build a simple repository",
                        codeExamples: [
                            {
                                description: "Repository generic over entity type",
                                code: `from typing import TypeVar, Generic, List, Optional

T = TypeVar('T')

class Repository(Generic[T]):
    def __init__(self) -> None:
        self._items: List[T] = []

    def add(self, item: T) -> None:
        self._items.append(item)

    def find(self, predicate) -> Optional[T]:
        for item in self._items:
            if predicate(item):
                return item
        return None

class User:
    def __init__(self, id: int, name: str):
        self.id = id
        self.name = name

user_repo = Repository[User]()
user_repo.add(User(1, "Alice"))
user_repo.add(User(2, "Bob"))

found = user_repo.find(lambda u: u.name == "Bob")
if found:
    print(found.id)  # 2`,
                                explanations: [
                                    "Repository is generic over any entity type.",
                                    "user_repo is specialized for User.",
                                    "The find method returns Optional[T], so type checker knows found is Optional[User].",
                                    "The output is 2."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2`,
                            explanations: [
                                "The find method locates the User with name 'Bob'.",
                                "found is a User object, so found.id gives 2.",
                                "Type checking would prevent assigning found to a non-Optional variable without handling None."
                            ]
                        },
                        explanations: [
                            "Generic classes are ideal for data access patterns.",
                            "They provide type safety for the entities being stored.",
                            "This pattern is common in ORM repositories and service classes."
                        ]
                    }
                ],
                commonCases: [
                    "Collection classes: Stack, Queue, LinkedList.",
                    "Data access objects and repositories.",
                    "Wrapper classes that hold a value and provide operations on it.",
                    "Dependency injection containers."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Forgetting to inherit from Generic[T]",
                        codeExamples: [
                            {
                                description: "Incorrect: class using T without Generic base",
                                code: `from typing import TypeVar, List

T = TypeVar('T')

class Box:
    def __init__(self, item: T):
        self.item = item`,
                                explanations: [
                                    "The class Box uses T but does not inherit from Generic[T].",
                                    "Type checkers will treat T as an undefined type variable in this context.",
                                    "The class is not actually generic; subscripting Box[int] will fail or be meaningless."
                                ]
                            },
                            {
                                description: "Corrected: inherit from Generic[T]",
                                code: `from typing import TypeVar, Generic, List

T = TypeVar('T')

class Box(Generic[T]):
    def __init__(self, item: T):
        self.item = item`,
                                explanations: [
                                    "Now Box is a proper generic class.",
                                    "Box[int] creates a specialized type alias.",
                                    "Type checker can infer the type of item."
                                ]
                            }
                        ],
                        explanations: [
                            "Generic[T] is required for a class to be considered generic by type checkers.",
                            "Without it, T is not bound to the class, and generic behavior is lost.",
                            "Always inherit from Generic when defining a generic class."
                        ]
                    },
                    {
                        description: "Using a TypeVar without proper variance for mutable containers",
                        codeExamples: [
                            {
                                description: "Incorrect: mutable generic class without variance specification",
                                code: `from typing import TypeVar, Generic, List

T = TypeVar('T')

class Container(Generic[T]):
    def __init__(self):
        self.items: List[T] = []

def add_animal(container: Container[Animal]) -> None:
    container.items.append(Animal())

# Later, trying to use Container[Dog] where Container[Animal] is expected
# This would be unsound if not handled correctly`,
                                explanations: [
                                    "Container is invariant by default, meaning Container[Dog] is not a subtype of Container[Animal].",
                                    "This prevents unsound operations like adding a Cat to a list of Dogs.",
                                    "If you need covariance, you must specify covariant=True, but then you cannot have methods that accept T (like add)."
                                ]
                            },
                            {
                                description: "Corrected: using an immutable container or proper variance",
                                code: `from typing import TypeVar, Generic, List

T_co = TypeVar('T_co', covariant=True)

class ReadOnlyContainer(Generic[T_co]):
    def __init__(self, items: List[T_co]):
        self._items = items
    def get(self, index: int) -> T_co:
        return self._items[index]

# Now ReadOnlyContainer[Dog] is a subtype of ReadOnlyContainer[Animal]`,
                                explanations: [
                                    "Marking T as covariant (T_co) allows subtyping relationships.",
                                    "The class only reads T, never accepts it as input, ensuring soundness.",
                                    "Mutable containers should remain invariant or use contravariance for input positions."
                                ]
                            }
                        ],
                        explanations: [
                            "Variance is an advanced topic but critical for correct generic design.",
                            "Default invariance prevents type safety holes.",
                            "Understand variance rules before marking TypeVars as covariant or contravariant."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PEP 484 – Type Hints (Type Variables and Generics) - https://peps.python.org/pep-0484/#generics",
                    "Python typing module documentation - Generics - https://docs.python.org/3/library/typing.html#generics",
                    "PEP 695 – Type Parameter Syntax - https://peps.python.org/pep-0695/",
                    "Mypy documentation - Generics - https://mypy.readthedocs.io/en/stable/generics.html"
                ]
            }
        ]
    },
    {
        title: "Protocol and Structural Subtyping",
        definitions: [
            "Protocols (PEP 544) define structural typing in Python, allowing a class to be considered a subtype if it implements the required methods and attributes, regardless of inheritance.",
            "Technically, a protocol is defined by subclassing typing.Protocol and declaring method and attribute signatures. A class is a structural subtype if it has all members defined in the protocol. Static type checkers verify this structurally; optionally, protocols can be runtime checkable using @runtime_checkable.",
            "A protocol is like a checklist of capabilities. If your class has all the methods and attributes that a protocol requires, it automatically satisfies that protocol without needing to explicitly inherit from it."
        ],
        lists: [
            {
                title: "Defining Protocols",
                definitions: [
                    "A protocol is a special class that defines an interface structurally, not by inheritance.",
                    "Technically, subclass typing.Protocol and define method stubs (often with ... as body) and attribute annotations. The protocol can be used in type hints, and static checkers will verify that a given object has the required members.",
                    "You create a protocol by writing a class that lists the methods and attributes that something must have to be considered compatible, without providing implementation (or with default implementations)."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Defining a simple protocol",
                            code: `from typing import Protocol

class SupportsClose(Protocol):
    def close(self) -> None: ...

class File:
    def close(self) -> None:
        print("File closed")

class Socket:
    def close(self) -> None:
        print("Socket closed")

def close_resource(resource: SupportsClose) -> None:
    resource.close()

close_resource(File())
close_resource(Socket())`,
                            explanations: [
                                "SupportsClose is a Protocol with a close method.",
                                "File and Socket both have close, so they are structural subtypes.",
                                "close_resource accepts any object that satisfies the protocol.",
                                "No inheritance from SupportsClose is needed."
                            ]
                        },
                        {
                            description: "Protocol with attributes",
                            code: `from typing import Protocol

class Named(Protocol):
    name: str

    def get_name(self) -> str: ...

class Person:
    def __init__(self, name: str):
        self.name = name
    def get_name(self) -> str:
        return self.name

def print_name(obj: Named) -> None:
    print(obj.get_name())

print_name(Person("Alice"))`,
                            explanations: [
                                "Named protocol requires attribute name and method get_name.",
                                "Person satisfies both.",
                                "Type checker verifies that Person is a subtype of Named."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using protocols to define a file-like object interface",
                        codeExamples: [
                            {
                                description: "Protocol for reading data",
                                code: `from typing import Protocol

class Readable(Protocol):
    def read(self, size: int = -1) -> str: ...

class StringReader:
    def __init__(self, data: str):
        self._data = data
        self._pos = 0
    def read(self, size: int = -1) -> str:
        if size == -1:
            size = len(self._data) - self._pos
        chunk = self._data[self._pos:self._pos+size]
        self._pos += size
        return chunk

def consume(reader: Readable) -> str:
    return reader.read()

sr = StringReader("Hello, World!")
print(consume(sr))  # Hello, World!`,
                                explanations: [
                                    "Readable protocol requires a read method with a specific signature.",
                                    "StringReader implements read, so it's a valid argument.",
                                    "The function consume can accept any Readable object.",
                                    "Output is 'Hello, World!'"
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Hello, World!`,
                            explanations: [
                                "The read method returns the entire string when size=-1.",
                                "consume calls reader.read() with default size.",
                                "The output is the content of StringReader."
                            ]
                        },
                        explanations: [
                            "Protocols are perfect for defining file-like interfaces.",
                            "They allow custom implementations without inheriting from a base class.",
                            "Static checkers ensure all methods are present."
                        ]
                    }
                ],
                commonCases: [
                    "Defining callback interfaces for event systems.",
                    "Specifying required methods for plugin architectures.",
                    "Modeling file-like or stream-like objects.",
                    "Creating mockable interfaces for testing."
                ]
            },
            {
                title: "Runtime Checkable Protocols",
                definitions: [
                    "A runtime checkable protocol is a protocol decorated with @runtime_checkable that can be used with isinstance() and issubclass() at runtime.",
                    "Technically, @runtime_checkable modifies the protocol class to implement __instancecheck__ and __subclasscheck__ using structural checks based on the presence of methods and attributes defined in the protocol. It only checks for the existence of members, not their signatures.",
                    "If you mark a protocol as runtime checkable, you can ask Python at runtime: 'is this object a Readable?' and it will check if the object has a read method, without requiring it to inherit from Readable."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Defining and using a runtime checkable protocol",
                            code: `from typing import Protocol, runtime_checkable

@runtime_checkable
class Drawable(Protocol):
    def draw(self) -> None: ...

class Circle:
    def draw(self) -> None:
        print("Drawing circle")

class Square:
    def draw(self) -> None:
        print("Drawing square")

print(isinstance(Circle(), Drawable))  # True
print(isinstance(Square(), Drawable))  # True
print(isinstance("text", Drawable))    # False`,
                            explanations: [
                                "@runtime_checkable enables isinstance checks.",
                                "Circle and Square have draw, so they pass.",
                                "A string does not have draw, so fails.",
                                "The check is structural, not nominal."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Runtime validation of objects against a protocol",
                        codeExamples: [
                            {
                                description: "Checking if an object supports iteration via protocol",
                                code: `from typing import Protocol, runtime_checkable

@runtime_checkable
class Iterable(Protocol):
    def __iter__(self) -> object: ...

print(isinstance([1,2,3], Iterable))   # True
print(isinstance("abc", Iterable))     # True
print(isinstance(5, Iterable))         # False`,
                                explanations: [
                                    "Iterable protocol requires __iter__ method.",
                                    "List and str have __iter__, so True.",
                                    "int does not, so False.",
                                    "This works without importing collections.abc.Iterable."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `True
True
False`,
                            explanations: [
                                "First line: list has __iter__.",
                                "Second line: str has __iter__.",
                                "Third line: int does not have __iter__."
                            ]
                        },
                        explanations: [
                            "Runtime checkable protocols are useful for dynamic type validation.",
                            "They can replace ad-hoc hasattr checks in many cases.",
                            "They work with Python's isinstance machinery seamlessly."
                        ]
                    }
                ],
                commonCases: [
                    "Validating plugin interfaces at load time.",
                    "Checking if an object satisfies a callback protocol before calling.",
                    "Implementing dynamic dispatch based on structural capabilities."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using a protocol without inheriting from Protocol",
                        codeExamples: [
                            {
                                description: "Incorrect: protocol defined as plain class",
                                code: `class SupportsClose:
    def close(self) -> None: ...

def close_resource(resource: SupportsClose) -> None:
    resource.close()`,
                                explanations: [
                                    "SupportsClose is a regular class, not a Protocol.",
                                    "Type checkers will require actual inheritance from SupportsClose, not structural compatibility.",
                                    "Objects that have close but do not inherit will be flagged as errors."
                                ]
                            },
                            {
                                description: "Corrected: inherit from Protocol",
                                code: `from typing import Protocol

class SupportsClose(Protocol):
    def close(self) -> None: ...

def close_resource(resource: SupportsClose) -> None:
    resource.close()`,
                                explanations: [
                                    "Now SupportsClose is a proper protocol.",
                                    "Any class with close will be accepted structurally.",
                                    "This is the intended behavior."
                                ]
                            }
                        ],
                        explanations: [
                            "Forgetting Protocol base defeats structural typing.",
                            "Always subclass Protocol for interface definitions.",
                            "This is a common mistake when first using protocols."
                        ]
                    },
                    {
                        description: "Using runtime_checkable on a protocol with generic parameters",
                        codeExamples: [
                            {
                                description: "Incorrect: runtime_checkable on generic protocol",
                                code: `from typing import Protocol, TypeVar, runtime_checkable

T = TypeVar('T')

@runtime_checkable
class Container(Protocol[T]):
    def __iter__(self) -> object: ...`,
                                explanations: [
                                    "Generic protocols cannot be runtime checkable.",
                                    "This raises TypeError: Protocols with non-method members don't support issubclass().",
                                    "Type parameters make it impossible to check structure without knowing T."
                                ]
                            },
                            {
                                description: "Corrected: remove generics or don't use runtime_checkable",
                                code: `from typing import Protocol, runtime_checkable

@runtime_checkable
class Container(Protocol):
    def __iter__(self) -> object: ...`,
                                explanations: [
                                    "Removing TypeVar makes it non-generic and runtime checkable.",
                                    "Alternatively, keep generics but skip @runtime_checkable.",
                                    "Static checking still works for generic protocols."
                                ]
                            }
                        ],
                        explanations: [
                            "Be aware of the limitation: generic protocols cannot be runtime checkable.",
                            "If runtime checks are needed, use a non-generic protocol or a custom metaclass.",
                            "This error is common when combining advanced features."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PEP 544 – Protocols: Structural subtyping (static duck typing) - https://peps.python.org/pep-0544/",
                    "Python typing module documentation - Protocols - https://docs.python.org/3/library/typing.html#protocols",
                    "Mypy documentation - Protocols - https://mypy.readthedocs.io/en/stable/protocols.html"
                ]
            }
        ]
    },
    {
        title: "Type Checking and Runtime Enforcement",
        definitions: [
            "Type checking can be performed statically (before execution, using tools like mypy) or dynamically (at runtime, using isinstance, type annotations with decorators, or third-party libraries). Python itself does not enforce type hints.",
            "Technically, static type checking analyzes source code or bytecode to detect type inconsistencies without running the program. Runtime enforcement adds checks in the code to validate types during execution, often using isinstance or libraries like pydantic, typeguard, or beartype.",
            "You can either use a tool to check your code for type errors before running it (like a spellchecker for types), or add checks inside your code that run while the program is executing to catch wrong types as they happen."
        ],
        lists: [
            {
                title: "Static Type Checking with mypy",
                definitions: [
                    "Static type checking is the process of analyzing code without executing it to find type errors, using tools such as mypy, pyright, pyre, or pytype.",
                    "Technically, mypy parses Python code, builds an abstract syntax tree, performs type inference and checking based on type hints and known types of standard library functions, and reports inconsistencies. It does not run the code.",
                    "Static type checking is like having a friend read over your code and point out places where you might pass the wrong kind of data to a function, without actually running the program."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Running mypy on a Python file",
                            code: `# example.py
def add(a: int, b: int) -> int:
    return a + b

result = add(1, "two")  # mypy will report an error`,
                            explanations: [
                                "The function add expects two ints.",
                                "Calling add(1, 'two') passes a str as second argument.",
                                "Running `mypy example.py` will output an error: Argument 2 to 'add' has incompatible type 'str'; expected 'int'."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Static checking of a function with union types",
                        codeExamples: [
                            {
                                description: "Function that accepts int or str",
                                code: `from typing import Union

def stringify(value: Union[int, str]) -> str:
    if isinstance(value, int):
        return str(value)
    else:
        return value

result = stringify(10)  # OK
# result2 = stringify([1,2])  # mypy error`,
                                explanations: [
                                    "stringify accepts int or str.",
                                    "The isinstance check narrows the type inside the if block.",
                                    "Calling with a list is a type error detected by mypy.",
                                    "Runtime would also raise TypeError if not handled."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `No runtime output; mypy reports:
error: Argument 1 to "stringify" has incompatible type "list[int]"; expected "Union[int, str]"`,
                            explanations: [
                                "The output shown is from running mypy on the code with the offending line uncommented.",
                                "Without that line, the program runs successfully and prints '10' if print is added.",
                                "Static checking prevents the bug before running."
                            ]
                        },
                        explanations: [
                            "Static type checking is especially valuable in large projects.",
                            "It catches mistakes that might only appear in rare code paths.",
                            "Combined with runtime checks, it provides robust type safety."
                        ]
                    }
                ],
                commonCases: [
                    "Enforcing type consistency in a large codebase maintained by multiple developers.",
                    "Running mypy in CI to fail builds on type errors.",
                    "Gradual adoption: adding type hints to legacy code and increasing strictness over time."
                ]
            },
            {
                title: "Runtime Type Enforcement",
                definitions: [
                    "Runtime type enforcement involves checking types while the program is running, either manually with isinstance/issubclass, or automatically using decorators, context managers, or libraries like typeguard, pydantic, beartype, or enforce.",
                    "Technically, runtime checks add code that validates the types of function arguments and return values at call time. This can be done manually or by wrapping functions with decorators that inspect annotations and perform checks.",
                    "Runtime enforcement means your program will actively check that the data it receives is of the correct type before proceeding, and raise an error immediately if not, rather than failing later in a confusing way."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Manual runtime type checking with isinstance",
                            code: `def add(a: int, b: int) -> int:
    if not isinstance(a, int) or not isinstance(b, int):
        raise TypeError("Both arguments must be int")
    return a + b

try:
    add(1, "two")
except TypeError as e:
    print(e)`,
                            explanations: [
                                "The function explicitly checks types.",
                                "If wrong types, raises TypeError with custom message.",
                                "The try-except catches and prints the error.",
                                "Output: Both arguments must be int"
                            ]
                        },
                        {
                            description: "Using typeguard decorator for automatic checking",
                            code: `from typeguard import typechecked

@typechecked
def add(a: int, b: int) -> int:
    return a + b

# add(1, "two")  # raises TypeError automatically`,
                            explanations: [
                                "The @typechecked decorator wraps the function to check annotations.",
                                "Calling add(1, 'two') raises TypeError.",
                                "No manual checks needed.",
                                "Requires installing typeguard package."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Runtime validation of API input using pydantic",
                        codeExamples: [
                            {
                                description: "Pydantic model for validating user data",
                                code: `from pydantic import BaseModel, ValidationError

class User(BaseModel):
    id: int
    name: str
    email: str

try:
    user = User(id='not_an_int', name='Alice', email='alice@example.com')
except ValidationError as e:
    print(e)`,
                                explanations: [
                                    "User is a pydantic model with type annotations.",
                                    "Pydantic validates and coerces types at instantiation.",
                                    "Passing id='not_an_int' fails validation.",
                                    "The error is printed as a ValidationError with details."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `1 validation error for User
id
  value is not a valid integer (type=type_error.integer)`,
                            explanations: [
                                "Pydantic reports exactly which field failed and why.",
                                "This is a robust way to validate external input.",
                                "The model also coerces acceptable values (e.g., '123' to 123)."
                            ]
                        },
                        explanations: [
                            "Runtime enforcement is crucial at system boundaries.",
                            "Pydantic integrates with FastAPI and other frameworks for automatic validation.",
                            "It combines type hints with runtime checking elegantly."
                        ]
                    }
                ],
                commonCases: [
                    "Validating request payloads in web frameworks (FastAPI, Flask with pydantic).",
                    "Enforcing types in plugin systems where plugins are loaded dynamically.",
                    "Checking configuration values loaded from files or environment variables.",
                    "Using typeguard in test suites to ensure mocks match expected interfaces."
                ]
            },
            {
                title: "Type Guards and Narrowing",
                definitions: [
                    "Type guards are expressions or functions that narrow the type of a variable within a certain scope, often using isinstance, issubclass, or custom user-defined guards (PEP 647). Type narrowing is the process by which a static type checker reduces the possible types of a variable based on control flow.",
                    "Technically, after an isinstance check in an if statement, mypy and other checkers understand that within that block, the variable's type is restricted. Python 3.10 introduced typing.TypeGuard to create user-defined type guard functions that inform the checker about narrowing.",
                    "When you check 'if isinstance(x, int):', Python knows that inside that if block, x is definitely an int. This is called narrowing, and it helps both you and type checkers understand the code better."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Type narrowing with isinstance",
                            code: `def process(value: object) -> None:
    if isinstance(value, int):
        # value is narrowed to int here
        print(value + 1)
    else:
        # value is still object
        print("Not an int")`,
                            explanations: [
                                "The isinstance check narrows value to int in the if block.",
                                "Inside the block, operations for int are allowed.",
                                "In the else block, value remains object, so int operations are not safe."
                            ]
                        },
                        {
                            description: "User-defined type guard with TypeGuard (Python 3.10+)",
                            code: `from typing import TypeGuard

def is_string_list(val: list[object]) -> TypeGuard[list[str]]:
    return all(isinstance(x, str) for x in val)

def process(val: list[object]) -> None:
    if is_string_list(val):
        # val is narrowed to list[str]
        print(", ".join(val))
    else:
        print("Not all strings")`,
                            explanations: [
                                "is_string_list returns TypeGuard[list[str]], indicating that if True, val is list[str].",
                                "The type checker uses this to narrow the type inside the if block.",
                                "This allows calling str methods safely."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using TypeGuard to validate a custom data structure",
                        codeExamples: [
                            {
                                description: "Type guard for a dict that acts as a point",
                                code: `from typing import TypeGuard, TypedDict

class Point(TypedDict):
    x: float
    y: float

def is_point(data: dict) -> TypeGuard[Point]:
    return 'x' in data and 'y' in data and isinstance(data['x'], (int, float)) and isinstance(data['y'], (int, float))

def process(data: dict) -> None:
    if is_point(data):
        # data is narrowed to Point
        print(f"Distance from origin: { (data['x']**2 + data['y']**2) ** 0.5 }")
    else:
        print("Invalid point")`,
                                explanations: [
                                    "is_point checks if data has x and y keys with numeric values.",
                                    "If True, data is considered a Point by the type checker.",
                                    "Inside the if, data['x'] is known to be float, allowing arithmetic.",
                                    "Output: Distance from origin: 5.0 (for data={'x':3, 'y':4})"
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Distance from origin: 5.0`,
                            explanations: [
                                "For data = {'x': 3, 'y': 4}, is_point returns True.",
                                "The arithmetic computes sqrt(3^2+4^2)=5.0.",
                                "The type checker is satisfied that data['x'] is float."
                            ]
                        },
                        explanations: [
                            "Type guards enable complex validation logic to inform the type system.",
                            "They are especially useful when parsing external data with flexible structures.",
                            "This reduces the need for type casts (typing.cast)."
                        ]
                    }
                ],
                commonCases: [
                    "Parsing JSON data and narrowing to TypedDict or dataclass.",
                    "Validating user input before processing.",
                    "Refining union types (e.g., int | str) based on conditions.",
                    "Building custom validation functions for domain objects."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using type() instead of isinstance for type checks",
                        codeExamples: [
                            {
                                description: "Incorrect: type(obj) == SomeClass",
                                code: `def process(obj: object) -> None:
    if type(obj) == int:
        print("Integer")
    else:
        print("Not integer")

process(True)  # Outputs "Not integer" because bool is subclass of int`,
                                explanations: [
                                    "type(obj) == int fails for subclasses.",
                                    "In Python, bool is a subclass of int, so True is an int.",
                                    "Using type() misses subclasses, leading to incorrect behavior."
                                ]
                            },
                            {
                                description: "Corrected: use isinstance",
                                code: `def process(obj: object) -> None:
    if isinstance(obj, int):
        print("Integer")
    else:
        print("Not integer")

process(True)  # Outputs "Integer" because bool is int subclass`,
                                explanations: [
                                    "isinstance correctly handles subclasses.",
                                    "True is considered int, so 'Integer' is printed.",
                                    "This is the recommended way for type checks."
                                ]
                            }
                        ],
                        explanations: [
                            "type() should only be used when you need the exact type, not subclasses.",
                            "For polymorphic behavior, always use isinstance or issubclass.",
                            "This mistake can cause subtle bugs when dealing with inheritance."
                        ]
                    },
                    {
                        description: "Assuming type hints are checked at runtime",
                        codeExamples: [
                            {
                                description: "Incorrect: expecting TypeError automatically",
                                code: `def add(a: int, b: int) -> int:
    return a + b

try:
    add("1", "2")
except TypeError:
    print("Caught type error")`,
                                explanations: [
                                    "No TypeError is raised because type hints are not enforced.",
                                    "The function concatenates strings and returns '12'.",
                                    "The try block does not catch anything; program continues without printing."
                                ]
                            },
                            {
                                description: "Corrected: add explicit runtime check",
                                code: `def add(a: int, b: int) -> int:
    if not isinstance(a, int) or not isinstance(b, int):
        raise TypeError("Arguments must be int")
    return a + b

try:
    add("1", "2")
except TypeError as e:
    print("Caught type error:", e)`,
                                explanations: [
                                    "Now the function raises TypeError.",
                                    "The try block catches it and prints the message.",
                                    "This enforces the type contract at runtime."
                                ]
                            }
                        ],
                        explanations: [
                            "Do not confuse static type hints with runtime enforcement.",
                            "If you need runtime checks, implement them explicitly or use a library.",
                            "Static checking and runtime checking serve different purposes."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Mypy documentation - https://mypy.readthedocs.io/",
                    "PEP 647 – User-Defined Type Guards - https://peps.python.org/pep-0647/",
                    "Python typing module documentation - https://docs.python.org/3/library/typing.html",
                    "Pydantic documentation - https://docs.pydantic.dev/",
                    "Typeguard documentation - https://typeguard.readthedocs.io/"
                ]
            }
        ]
    },
    {
        title: "Advanced Typing Features",
        definitions: [
            "Advanced typing features include constructs that go beyond basic annotations: Union and Optional, Literal types, TypedDict, Final, Annotated, and more. These allow expressing more precise type contracts.",
            "Technically, these features are provided by the typing module and special forms introduced in PEPs 484, 586, 589, 591, 593, etc. They enable static type checkers to enforce stricter constraints and model real-world data more accurately.",
            "These are extra tools in the type hint toolbox: you can say a value can be exactly 'red', 'green', or 'blue' (Literal), a dictionary must have specific keys with specific types (TypedDict), a variable cannot be reassigned (Final), or attach metadata to a type (Annotated)."
        ],
        lists: [
            {
                title: "Union and Optional",
                definitions: [
                    "Union types allow a variable to be one of several types, and Optional is a shorthand for Union[T, None].",
                    "Technically, Union[A, B] is a special form that means the type can be either A or B. In Python 3.10+, the | operator can be used: A | B. Optional[T] is equivalent to Union[T, None] or T | None.",
                    "If a function parameter can be a string or a number, you can write Union[str, int]. If it can also be None, use Optional[str]."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Using Union and Optional",
                            code: `from typing import Union, Optional

def parse_value(value: Union[int, str]) -> Optional[float]:
    if isinstance(value, int):
        return float(value)
    elif isinstance(value, str):
        try:
            return float(value)
        except ValueError:
            return None
    return None`,
                            explanations: [
                                "value can be int or str.",
                                "Return type is Optional[float], meaning float or None.",
                                "isinstance checks narrow the type inside each branch.",
                                "Using Python 3.10+, could write int | str and float | None."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Function that accepts multiple types and uses narrowing",
                        codeExamples: [
                            {
                                description: "Processing an ID that can be int or str",
                                code: `from typing import Union

def get_user(user_id: Union[int, str]) -> str:
    if isinstance(user_id, int):
        return f"User with numeric ID: {user_id}"
    else:
        return f"User with string ID: {user_id}"

print(get_user(123))
print(get_user("abc"))`,
                                explanations: [
                                    "The function handles both int and str.",
                                    "isinstance narrows the type, so the f-string works for each.",
                                    "Outputs show different messages based on type."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `User with numeric ID: 123
User with string ID: abc`,
                            explanations: [
                                "First call: user_id is int, so numeric branch.",
                                "Second call: user_id is str, so string branch.",
                                "This pattern is common for APIs that accept multiple identifier types."
                            ]
                        },
                        explanations: [
                            "Union types are essential for modeling flexible inputs.",
                            "Type narrowing ensures safe operations on each possible type.",
                            "Static checkers verify that all union members are handled."
                        ]
                    }
                ],
                commonCases: [
                    "Function parameters that accept multiple input types.",
                    "Return types that may be None or a value.",
                    "Parsing functions that return different types based on input."
                ]
            },
            {
                title: "Literal Types",
                definitions: [
                    "Literal types allow specifying that a variable can only take specific literal values, not just any value of a type.",
                    "Technically, Literal[\"a\", \"b\", \"c\"] creates a type that is a subtype of str but only allows those exact strings. It is introduced in PEP 586 and supported by type checkers.",
                    "You can say that a parameter can only be 'left', 'right', or 'center', not any string. This is useful for enums-like behavior without a full enum class."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Using Literal for function parameters",
                            code: `from typing import Literal

def set_alignment(align: Literal['left', 'center', 'right']) -> None:
    print(f"Aligning to {align}")

set_alignment('center')
# set_alignment('top')  # type checker error`,
                            explanations: [
                                "align can only be 'left', 'center', or 'right'.",
                                "Passing 'center' is valid.",
                                "Passing 'top' is a type error caught by mypy.",
                                "Runtime allows any string, but static checking prevents mistakes."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using Literal with a match statement",
                        codeExamples: [
                            {
                                description: "Exhaustive handling of Literal values",
                                code: `from typing import Literal

Mode = Literal['read', 'write', 'execute']

def perform(mode: Mode) -> str:
    if mode == 'read':
        return "Reading"
    elif mode == 'write':
        return "Writing"
    elif mode == 'execute':
        return "Executing"
    # No else needed; type checker knows all cases covered

print(perform('write'))`,
                                explanations: [
                                    "Mode is a type alias for three literal strings.",
                                    "The function handles each possible value.",
                                    "If a new value were added to Mode, mypy would report a missing branch.",
                                    "Output: Writing"
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Writing`,
                            explanations: [
                                "The call perform('write') matches the second branch.",
                                "The type checker ensures no other string can be passed.",
                                "This pattern is useful for state machines."
                            ]
                        },
                        explanations: [
                            "Literal types enable exhaustive pattern checking.",
                            "They are lighter weight than Enum and work well with plain strings.",
                            "Static checkers provide completeness analysis."
                        ]
                    }
                ],
                commonCases: [
                    "Defining allowed HTTP methods: Literal['GET', 'POST', 'PUT', 'DELETE'].",
                    "Specifying log levels: Literal['DEBUG', 'INFO', 'WARNING', 'ERROR'].",
                    "Configuring feature flags with exact values."
                ]
            },
            {
                title: "TypedDict",
                definitions: [
                    "TypedDict allows specifying the structure of a dictionary with fixed keys and types for each value.",
                    "Technically, TypedDict is a class that inherits from typing.TypedDict and defines keys using class-level annotations. It is used for static checking of dictionary shapes, often for JSON-like data. It does not create a real class for instantiation; instances are just dicts.",
                    "If you have a dictionary that always has 'name' (string) and 'age' (int), you can define a TypedDict to say so, and the type checker will ensure you don't misspell keys or use wrong types."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Defining and using TypedDict",
                            code: `from typing import TypedDict

class Person(TypedDict):
    name: str
    age: int
    email: str

def process(person: Person) -> None:
    print(person['name'], person['age'])

p: Person = {'name': 'Alice', 'age': 30, 'email': 'a@b.com'}
process(p)
# p2: Person = {'name': 'Bob'}  # type error: missing keys`,
                            explanations: [
                                "Person TypedDict requires name, age, email.",
                                "The function process expects a Person.",
                                "The dictionary p satisfies the structure.",
                                "Omitting a required key would be flagged by type checker."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using TypedDict for API response validation with mypy",
                        codeExamples: [
                            {
                                description: "TypedDict for a user API response",
                                code: `from typing import TypedDict, Optional

class ApiResponse(TypedDict):
    status: str
    data: Optional[dict]
    error: Optional[str]

def handle_response(resp: ApiResponse) -> None:
    if resp['status'] == 'success':
        print(resp['data'])
    else:
        print(resp['error'])

resp: ApiResponse = {'status': 'success', 'data': {'id': 1}, 'error': None}
handle_response(resp)`,
                                explanations: [
                                    "ApiResponse defines keys with types.",
                                    "handle_response checks status and accesses appropriate fields.",
                                    "Type checker ensures resp['data'] is Optional[dict], so checking status first narrows? Actually not, but it's an example.",
                                    "Output: {'id': 1}"
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `{'id': 1}`,
                            explanations: [
                                "The status is 'success', so data is printed.",
                                "data is {'id': 1}.",
                                "The error field is None but not printed."
                            ]
                        },
                        explanations: [
                            "TypedDict is ideal for external data with known schema.",
                            "It provides static safety without runtime overhead.",
                            "Commonly used with pydantic (which also does runtime validation)."
                        ]
                    }
                ],
                commonCases: [
                    "Typing JSON API responses.",
                    "Defining configuration dictionaries.",
                    "Passing structured data between functions."
                ]
            },
            {
                title: "Final and Annotated",
                definitions: [
                    "Final indicates that a variable, attribute, or method should not be overridden or reassigned. Annotated allows attaching arbitrary metadata to a type, useful for validation or serialization hints.",
                    "Technically, Final is a special typing construct (PEP 591) that can be used as Final[type] for variables, or to mark methods as final (cannot be overridden). Annotated (PEP 593) wraps a type and metadata, e.g., Annotated[int, Unit('kg')], which does not affect the type but can be used by libraries.",
                    "Final means 'this value should not change' – like a constant. Annotated is like adding a sticky note to a type with extra information, like 'this int represents kilograms'."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Using Final for constants and methods",
                            code: `from typing import Final

MAX_SIZE: Final[int] = 100

class Base:
    def connect(self) -> None:
        print("Connecting")

class Derived(Base):
    def connect(self) -> None:  # type checker error if Base.connect is final
        print("Derived connect")`,
                            explanations: [
                                "MAX_SIZE is Final, so reassigning it is a type error.",
                                "Marking methods as final requires using @final decorator from typing (or typing_extensions).",
                                "In the example, Base.connect is not marked final, but if it were, Derived could not override."
                            ]
                        },
                        {
                            description: "Using Annotated to attach metadata",
                            code: `from typing import Annotated

def get_temperature() -> Annotated[float, "celsius"]:
    return 36.6

temp: Annotated[float, "celsius"] = get_temperature()
print(temp)`,
                            explanations: [
                                "Annotated[float, 'celsius'] means the float is in Celsius.",
                                "The metadata is not used at runtime unless a library reads it.",
                                "FastAPI uses Annotated for query parameter validation."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using Final for configuration constants",
                        codeExamples: [
                            {
                                description: "Defining immutable configuration",
                                code: `from typing import Final

class Config:
    API_URL: Final[str] = "https://api.example.com"
    TIMEOUT: Final[int] = 30

def connect() -> None:
    print(Config.API_URL, Config.TIMEOUT)

# Config.API_URL = "other"  # mypy error: Cannot assign to final attribute`,
                                explanations: [
                                    "Config.API_URL and TIMEOUT are final.",
                                    "Attempting to reassign them is a static type error.",
                                    "This documents that these values are constants."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `https://api.example.com 30`,
                            explanations: [
                                "connect prints the configuration values.",
                                "No runtime enforcement, but tools prevent reassignment.",
                                "The constants remain unchanged."
                            ]
                        },
                        explanations: [
                            "Final is useful for defining immutable configuration or constants.",
                            "It communicates intent to other developers.",
                            "Static checkers enforce the immutability."
                        ]
                    }
                ],
                commonCases: [
                    "Defining constants that should not be modified.",
                    "Preventing method overriding in framework base classes.",
                    "Using Annotated with FastAPI for request parameter metadata.",
                    "Attaching units or validation rules to numeric types."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using Literal with variables instead of literal values",
                        codeExamples: [
                            {
                                description: "Incorrect: Literal with a variable",
                                code: `from typing import Literal

mode = "read"
def set_mode(m: Literal[mode]) -> None:  # error: Variable not allowed in Literal
    pass`,
                                explanations: [
                                    "Literal requires actual literal values, not variables.",
                                    "The type checker cannot determine the exact value of mode.",
                                    "This raises a type checker error."
                                ]
                            },
                            {
                                description: "Corrected: use a type alias or Enum",
                                code: `from typing import Literal

Mode = Literal['read', 'write']

def set_mode(m: Mode) -> None:
    pass`,
                                explanations: [
                                    "Mode is a type alias for the literal values.",
                                    "The function accepts only those exact strings.",
                                    "This is the correct usage."
                                ]
                            }
                        ],
                        explanations: [
                            "Literal arguments must be literal constants, not variables.",
                            "For dynamic sets, consider using Enum or a plain string with validation.",
                            "This is a common mistake when first using Literal."
                        ]
                    },
                    {
                        description: "Forgetting that TypedDict is not a real class",
                        codeExamples: [
                            {
                                description: "Incorrect: trying to instantiate TypedDict",
                                code: `from typing import TypedDict

class Person(TypedDict):
    name: str
    age: int

p = Person(name='Alice', age=30)  # TypeError`,
                                explanations: [
                                    "TypedDict is not a class that can be instantiated.",
                                    "It's only a type hint; the actual object must be a dict.",
                                    "Attempting to call Person() raises TypeError at runtime."
                                ]
                            },
                            {
                                description: "Corrected: create a dict and annotate it",
                                code: `from typing import TypedDict

class Person(TypedDict):
    name: str
    age: int

p: Person = {'name': 'Alice', 'age': 30}`,
                                explanations: [
                                    "Creating a dict and annotating it as Person works.",
                                    "Static checkers will validate the keys and types.",
                                    "Runtime behavior is just a dict."
                                ]
                            }
                        ],
                        explanations: [
                            "TypedDict is a special construct, not a class.",
                            "Do not try to use it for instantiation or isinstance.",
                            "It is designed for static checking of dictionary shapes."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PEP 586 – Literal Types - https://peps.python.org/pep-0586/",
                    "PEP 589 – TypedDict: Type Hints for Dictionaries with a Fixed Set of Keys - https://peps.python.org/pep-0589/",
                    "PEP 591 – Adding a final qualifier to typing - https://peps.python.org/pep-0591/",
                    "PEP 593 – Flexible function and variable annotations - https://peps.python.org/pep-0593/",
                    "Python typing module documentation - https://docs.python.org/3/library/typing.html"
                ]
            }
        ]
    }
]