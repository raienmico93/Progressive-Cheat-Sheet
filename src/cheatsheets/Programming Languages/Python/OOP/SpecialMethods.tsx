import { type Components } from "../../../../components/Documentation";

export const PythonSpecialMethods: Components[] = [
    {
        title: "Python Special Methods",
        definitions: [
            "Special methods, also known as magic methods or dunder methods, are predefined methods in Python that allow objects to implement and customize behavior for built-in operations, protocols, and language constructs.",
            "Special methods are methods with double underscores before and after their names (e.g., __init__, __str__, __add__). They are called implicitly by Python in response to operations on objects. They define how objects behave with operators, built-in functions, iteration, context management, and more.",
            "Special methods are like secret buttons on an object that Python presses automatically when you use certain features. For example, when you write len(obj), Python looks for the object's __len__ method to get the length."
        ],
        lists: [
            {
                title: "__init__ (Constructor)",
                definitions: [
                    "The __init__ method is the initializer for a class. It is called automatically after an instance is created and is used to set up the initial state of the object.",
                    "__init__(self, ...) is an instance method that initializes the newly created object. It receives the instance as the first argument (self) and any additional arguments passed to the class constructor. It must return None.",
                    "__init__ is like the setup instructions for a new object. When you create an object, Python automatically runs this method to give the object its starting values."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of __init__",
                                    code: `class MyClass:\n    def __init__(self, param1, param2=default):\n        # initialization code\n        self.attr1 = param1\n        self.attr2 = param2\n        # other setup`,
                                    explanations: [
                                        "Defined inside a class.",
                                        "First parameter is always self, which refers to the instance.",
                                        "Additional parameters can be required or have defaults.",
                                        "The body assigns attributes using self.attribute_name = value.",
                                        "Must not return any value explicitly (None is implicit)."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Simple class with required attributes",
                                codeExamples: [
                                    {
                                        description: "Define a Person class with name and age",
                                        code: `# Example: Simple Person class\nclass Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n# Create instance\np = Person("Alice", 30)\nprint(p.name, p.age)`,
                                        explanations: [
                                            "The class Person defines __init__ with parameters name and age.",
                                            "Inside __init__, self.name and self.age are assigned.",
                                            "When Person('Alice', 30) is called, Python creates instance and calls __init__ with 'Alice' and 30.",
                                            "Print statement shows attributes."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Alice 30`,
                                    explanations: [
                                        "The attributes were successfully initialized."
                                    ]
                                },
                                explanations: [
                                    "This is the standard pattern for object initialization.",
                                    "Attributes are set on the instance using self."
                                ]
                            },
                            {
                                description: "Class with default values and validation",
                                codeExamples: [
                                    {
                                        description: "Rectangle with width and height, ensuring positive values",
                                        code: `# Example: Rectangle with validation\nclass Rectangle:\n    def __init__(self, width, height=1):\n        if width <= 0 or height <= 0:\n            raise ValueError("Dimensions must be positive")\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\nr = Rectangle(5, 3)\nprint(r.area())\n\n# This would raise ValueError\n# r2 = Rectangle(-1, 2)`,
                                        explanations: [
                                            "__init__ takes width and optional height (default 1).",
                                            "Validation checks both dimensions positive; raises ValueError otherwise.",
                                            "Attributes are set only after validation passes.",
                                            "Method area() uses the initialized attributes."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `15`,
                                    explanations: [
                                        "Area of 5x3 rectangle is 15."
                                    ]
                                },
                                explanations: [
                                    "Validation inside __init__ ensures objects are always in a valid state.",
                                    "Default parameters allow flexible instantiation."
                                ]
                            },
                            {
                                description: "Inheritance with super().__init__",
                                codeExamples: [
                                    {
                                        description: "Subclass calling parent initializer",
                                        code: `# Example: Inheritance with __init__\nclass Animal:\n    def __init__(self, name):\n        self.name = name\n\nclass Dog(Animal):\n    def __init__(self, name, breed):\n        super().__init__(name)  # Call parent's __init__\n        self.breed = breed\n\nd = Dog("Buddy", "Golden Retriever")\nprint(d.name, d.breed)`,
                                        explanations: [
                                            "Animal defines __init__ setting self.name.",
                                            "Dog's __init__ calls super().__init__(name) to initialize name, then sets breed.",
                                            "super() returns a proxy to the parent class.",
                                            "Without super().__init__(name), name would not be set."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Buddy Golden Retriever`,
                                    explanations: [
                                        "Both attributes are set correctly."
                                    ]
                                },
                                explanations: [
                                    "In inheritance, always call super().__init__ to initialize parent attributes.",
                                    "It ensures cooperative multiple inheritance works."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Creating user objects with required username and email.",
                            "Initializing database connections with credentials.",
                            "Setting up configuration objects with default and custom settings.",
                            "Constructing geometric shapes with validated dimensions.",
                            "Building objects from parsed data (e.g., JSON)."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting the self parameter",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class Person:\n    def __init__(name, age):\n        self.name = name\n        self.age = age\n\np = Person("Alice", 30)`,
                                        explanations: [
                                            "The __init__ method's first parameter must be self.",
                                            "Here name is treated as self, and age is missing; when called with two arguments, Python passes instance as first arg, so name gets instance, age gets 'Alice', and 30 is extra -> TypeError."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\np = Person("Alice", 30)`,
                                        explanations: [
                                            "self is properly included."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always include self as the first parameter in instance methods.",
                                    "The error often appears as 'takes X positional arguments but Y were given'."
                                ]
                            },
                            {
                                description: "Returning a value from __init__",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyClass:\n    def __init__(self):\n        return 42\n\nobj = MyClass()`,
                                        explanations: [
                                            "__init__ must return None.",
                                            "Returning 42 causes TypeError: __init__() should return None."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyClass:\n    def __init__(self):\n        self.value = 42\n\nobj = MyClass()`,
                                        explanations: [
                                            "Assign to self instead of returning."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Do not return any value from __init__; Python enforces this.",
                                    "Use attributes to store data."
                                ]
                            },
                            {
                                description: "Misspelling __init__",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyClass:\n    def _init_(self):  # single underscores\n        self.x = 1\n\nobj = MyClass()  # AttributeError: 'MyClass' object has no attribute 'x'`,
                                        explanations: [
                                            "The method is named _init_ instead of __init__ (double underscores).",
                                            "Python does not call it, so x is never set."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyClass:\n    def __init__(self):\n        self.x = 1\n\nobj = MyClass()\nprint(obj.x)`,
                                        explanations: [
                                            "Correct double underscores."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Double-check the spelling of dunder methods.",
                                    "Use an IDE with autocomplete to avoid typos."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - __init__ - https://docs.python.org/3/reference/datamodel.html#object.__init__",
                            "Python Official Documentation - Classes - https://docs.python.org/3/tutorial/classes.html",
                            "PEP 8 - Style Guide for Python Code - https://peps.python.org/pep-0008/"
                        ]
                    }
                ]
            },
            {
                title: "__repr__ and __str__",
                definitions: [
                    "__repr__ and __str__ are special methods that return string representations of an object. __repr__ is meant for developers and debugging, while __str__ is meant for end users.",
                    "__repr__(self) returns an official string representation that should be unambiguous and, ideally, eval-able to recreate the object. __str__(self) returns an informal, human-readable string. If __str__ is not defined, Python uses __repr__ as a fallback.",
                    "__repr__ is like a detailed label for programmers: it shows exactly what's inside. __str__ is like a friendly description for everyday users: it's nicer to read."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for __repr__ and __str__",
                                    code: `class MyClass:\n    def __repr__(self):\n        return "MyClass(...)"  # unambiguous, often like constructor call\n\n    def __str__(self):\n        return "Human-readable description"  # user-friendly`,
                                    explanations: [
                                        "Both methods must return a string.",
                                        "__repr__ is typically used in interactive sessions and debug output.",
                                        "__str__ is used by print() and str().",
                                        "If __str__ is missing, __repr__ is used as fallback."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Simple class with both methods",
                                codeExamples: [
                                    {
                                        description: "Point class with __repr__ and __str__",
                                        code: `# Example: Point with repr and str\nclass Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __repr__(self):\n        return f"Point({self.x}, {self.y})"\n\n    def __str__(self):\n        return f"({self.x}, {self.y})"\n\np = Point(3, 4)\nprint(repr(p))  # calls __repr__\nprint(str(p))   # calls __str__\nprint(p)        # print uses __str__`,
                                        explanations: [
                                            "__repr__ returns a string that looks like a constructor call.",
                                            "__str__ returns a tuple-like representation.",
                                            "repr() explicitly calls __repr__.",
                                            "str() and print() use __str__."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Point(3, 4)\n(3, 4)\n(3, 4)`,
                                    explanations: [
                                        "First line is from __repr__.",
                                        "Second and third lines from __str__ (print uses __str__)."
                                    ]
                                },
                                explanations: [
                                    "Having both methods gives different representations for different contexts.",
                                    "__repr__ is useful for debugging; __str__ for display."
                                ]
                            },
                            {
                                description: "Class with only __repr__",
                                codeExamples: [
                                    {
                                        description: "Using __repr__ as fallback for __str__",
                                        code: `# Example: Only __repr__ defined\nclass Car:\n    def __init__(self, make, model):\n        self.make = make\n        self.model = model\n\n    def __repr__(self):\n        return f"Car('{self.make}', '{self.model}')"\n\nc = Car("Toyota", "Corolla")\nprint(c)  # uses __repr__ because __str__ missing`,
                                        explanations: [
                                            "__str__ is not defined.",
                                            "print(c) falls back to __repr__.",
                                            "Output is the repr string."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Car('Toyota', 'Corolla')`,
                                    explanations: [
                                        "Since __str__ missing, Python uses __repr__."
                                    ]
                                },
                                explanations: [
                                    "It is often sufficient to implement only __repr__ for simple objects.",
                                    "It covers both str() and repr() calls."
                                ]
                            },
                            {
                                description: "Avoiding infinite recursion in __repr__",
                                codeExamples: [
                                    {
                                        description: "Safe repr for self-referencing structures",
                                        code: `# Example: Node with recursive repr\nclass Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\n    def __repr__(self):\n        # Avoid infinite loop by limiting or representing only value\n        return f"Node({self.value})"  # not showing next to prevent recursion\n\nn1 = Node(1)\nn2 = Node(2)\nn1.next = n2\nprint(repr(n1))  # safe`,
                                        explanations: [
                                            "If __repr__ included self.next, it could cause infinite recursion for cyclic lists.",
                                            "Here we only represent the value, not the linked nodes.",
                                            "This is a common pattern to avoid deep recursion."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Node(1)`,
                                    explanations: [
                                        "Only the node's own value is shown."
                                    ]
                                },
                                explanations: [
                                    "Be careful with recursive data structures.",
                                    "Sometimes you need to limit the representation depth."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Logging object states for debugging (__repr__).",
                            "Displaying user-friendly information in CLI tools (__str__).",
                            "Representing mathematical objects in symbolic computation.",
                            "Serializing objects to strings for caching or comparison.",
                            "Making errors messages more informative."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Returning a non-string",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyClass:\n    def __repr__(self):\n        return 123  # not a string\n\nobj = MyClass()\nrepr(obj)`,
                                        explanations: [
                                            "__repr__ must return a string.",
                                            "Returning int raises TypeError: __repr__ returned non-string (type int)."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyClass:\n    def __repr__(self):\n        return "MyClass()"`,
                                        explanations: [
                                            "Return a proper string."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Ensure both __repr__ and __str__ return str."
                                ]
                            },
                            {
                                description: "Infinite recursion due to self-reference in __repr__",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\n    def __repr__(self):\n        return f"Node({self.value}, next={self.next})"  # recursive\n\nn1 = Node(1)\nn2 = Node(2)\nn1.next = n2\nrepr(n1)  # RecursionError`,
                                        explanations: [
                                            "The __repr__ includes self.next, which calls repr on the next node, which includes its next, etc.",
                                            "If there is a cycle, infinite recursion."
                                        ]
                                    },
                                    {
                                        description: "Correct (limited representation)",
                                        code: `class Node:\n    def __init__(self, value):\n        self.value = value\n        self.next = None\n\n    def __repr__(self):\n        return f"Node({self.value})"  # avoid recursion\n\nn1 = Node(1)\nn2 = Node(2)\nn1.next = n2\nprint(repr(n1))  # Node(1)`,
                                        explanations: [
                                            "Only show the current node's value."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Avoid including references that can lead to deep recursion.",
                                    "Consider using a depth limit if representation of linked structures is needed."
                                ]
                            },
                            {
                                description: "Not defining __repr__ for debugging",
                                codeExamples: [
                                    {
                                        description: "Incorrect (default unhelpful repr)",
                                        code: `class Data:\n    def __init__(self, value):\n        self.value = value\n\nd = Data(10)\nprint(d)  # <__main__.Data object at 0x...>`,
                                        explanations: [
                                            "Without __repr__, the default representation shows memory address, not useful.",
                                            "Harder to debug."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class Data:\n    def __init__(self, value):\n        self.value = value\n\n    def __repr__(self):\n        return f"Data({self.value})"\n\nd = Data(10)\nprint(d)  # Data(10)`,
                                        explanations: [
                                            "Custom repr shows meaningful info."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always implement at least __repr__ for custom classes to improve debugging."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - __repr__ - https://docs.python.org/3/reference/datamodel.html#object.__repr__",
                            "Python Official Documentation - __str__ - https://docs.python.org/3/reference/datamodel.html#object.__str__",
                            "Python Official Documentation - Built-in Functions repr() - https://docs.python.org/3/library/functions.html#repr"
                        ]
                    }
                ]
            },
            {
                title: "__len__ and __bool__",
                definitions: [
                    "__len__ and __bool__ are special methods that allow objects to define their length and truth value, respectively.",
                    "__len__(self) should return a non-negative integer representing the number of items. It is called by the built-in len() function. __bool__(self) should return a boolean value indicating truthiness; it is called by bool() and in boolean contexts (if statements, and/or/not). If __bool__ is not defined, Python falls back to __len__.",
                    "__len__ lets Python know how many items are inside your object, like counting items in a box. __bool__ decides whether the object is considered 'truthy' or 'falsy', like deciding if the box is empty or not."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for __len__ and __bool__",
                                    code: `class MyClass:\n    def __len__(self):\n        return integer_length  # must be >= 0\n\n    def __bool__(self):\n        return bool_value  # True or False`,
                                    explanations: [
                                        "__len__ returns an integer (0 or more).",
                                        "__bool__ returns a boolean.",
                                        "If __bool__ is not defined, Python uses __len__: object is True if length > 0, False if length == 0.",
                                        "If neither is defined, object is always True."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Custom container with __len__",
                                codeExamples: [
                                    {
                                        description: "A simple stack implementation",
                                        code: `# Example: Stack with __len__\nclass Stack:\n    def __init__(self):\n        self._items = []\n\n    def push(self, item):\n        self._items.append(item)\n\n    def pop(self):\n        return self._items.pop()\n\n    def __len__(self):\n        return len(self._items)\n\ns = Stack()\nprint(len(s))  # 0\ns.push(10)\ns.push(20)\nprint(len(s))  # 2`,
                                        explanations: [
                                            "The internal list _items holds elements.",
                                            "__len__ returns length of that list.",
                                            "len(s) calls s.__len__()."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `0\n2`,
                                    explanations: [
                                        "Initially stack is empty, len=0.",
                                        "After two pushes, len=2."
                                    ]
                                },
                                explanations: [
                                    "This is a common pattern: delegating __len__ to an internal container."
                                ]
                            },
                            {
                                description: "Using __bool__ to check emptiness",
                                codeExamples: [
                                    {
                                        description: "Queue with __bool__",
                                        code: `# Example: Queue with __bool__\nclass Queue:\n    def __init__(self):\n        self._items = []\n\n    def enqueue(self, item):\n        self._items.append(item)\n\n    def dequeue(self):\n        return self._items.pop(0)\n\n    def __len__(self):\n        return len(self._items)\n\n    def __bool__(self):\n        return len(self._items) > 0\n\nq = Queue()\nprint(bool(q))  # False\nq.enqueue(1)\nprint(bool(q))  # True\nif q:\n    print("Queue has items")`,
                                        explanations: [
                                            "__bool__ returns True if there are items.",
                                            "bool(q) calls __bool__.",
                                            "if q uses __bool__ to decide."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `False\nTrue\nQueue has items`,
                                    explanations: [
                                        "Initially empty, bool False.",
                                        "After enqueue, bool True, then if condition passes."
                                    ]
                                },
                                explanations: [
                                    "__bool__ provides a clear semantic for truthiness.",
                                    "It can be more efficient than __len__ for expensive length calculations."
                                ]
                            },
                            {
                                description: "Fallback from __bool__ to __len__",
                                codeExamples: [
                                    {
                                        description: "Class with only __len__",
                                        code: `# Example: Fallback to __len__\nclass DataStore:\n    def __init__(self, data=None):\n        self.data = data if data is not None else []\n\n    def __len__(self):\n        return len(self.data)\n\n# No __bool__ defined\nds = DataStore()\nprint(bool(ds))  # False because len=0\nds.data = [1,2,3]\nprint(bool(ds))  # True`,
                                        explanations: [
                                            "Since __bool__ is not defined, Python uses __len__ for truthiness.",
                                            "Empty list => len=0 => False.",
                                            "Non-empty => True."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `False\nTrue`,
                                    explanations: [
                                        "Boolean evaluation falls back to length."
                                    ]
                                },
                                explanations: [
                                    "This behavior is useful for container-like objects."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Custom data structures (stacks, queues) reporting size.",
                            "Validation objects that are True only when valid.",
                            "Configuration objects that are False if not loaded.",
                            "ORM models where len() returns number of related objects.",
                            "Implementing collection-like classes that integrate with len() and boolean checks."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Returning a negative length",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class BadLen:\n    def __len__(self):\n        return -1\n\nobj = BadLen()\nlen(obj)`,
                                        explanations: [
                                            "__len__ must return a non-negative integer.",
                                            "Returning -1 causes ValueError: __len__() should return >= 0."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class GoodLen:\n    def __len__(self):\n        return 0  # or actual length`,
                                        explanations: [
                                            "Return a valid non-negative integer."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Ensure __len__ never returns negative."
                                ]
                            },
                            {
                                description: "Returning a non-integer from __len__",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class BadLen:\n    def __len__(self):\n        return "5"  # string\n\nobj = BadLen()\nlen(obj)`,
                                        explanations: [
                                            "__len__ must return an integer.",
                                            "Returning string raises TypeError: 'str' object cannot be interpreted as an integer."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class GoodLen:\n    def __len__(self):\n        return 5  # int`,
                                        explanations: [
                                            "Return an integer."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always return int from __len__."
                                ]
                            },
                            {
                                description: "__bool__ returning non-bool causing unexpected behavior",
                                codeExamples: [
                                    {
                                        description: "Incorrect (though not error, may be confusing)",
                                        code: `class MyBool:\n    def __bool__(self):\n        return 1  # not bool, but truthy\n\nobj = MyBool()\nprint(bool(obj))  # True, but __bool__ returned int\nprint(obj.__bool__())  # 1, not True`,
                                        explanations: [
                                            "Python coerces to bool, but it's better to return actual bool.",
                                            "Could lead to confusion if user calls __bool__ directly."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyBool:\n    def __bool__(self):\n        return True`,
                                        explanations: [
                                            "Return a bool."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Return actual bool from __bool__ for clarity."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - __len__ - https://docs.python.org/3/reference/datamodel.html#object.__len__",
                            "Python Official Documentation - __bool__ - https://docs.python.org/3/reference/datamodel.html#object.__bool__",
                            "Python Official Documentation - Truth Value Testing - https://docs.python.org/3/library/stdtypes.html#truth-value-testing"
                        ]
                    }
                ]
            },
            {
                title: "Comparison Methods (__eq__, __ne__, __lt__, __le__, __gt__, __ge__)",
                definitions: [
                    "Comparison methods are special methods that define how objects are compared using the rich comparison operators (==, !=, <, <=, >, >=).",
                    "Each operator corresponds to a dunder method: __eq__ for ==, __ne__ for !=, __lt__ for <, __le__ for <=, __gt__ for >, __ge__ for >=. They should return True or False, or NotImplemented if the comparison with the other type is not supported. Python also supports reflected versions and total ordering via functools.total_ordering.",
                    "Comparison methods let you teach Python how to compare your objects, like deciding which of two custom objects is 'bigger' or 'equal'."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for comparison methods",
                                    code: `class MyClass:\n    def __eq__(self, other):\n        # compare and return bool or NotImplemented\n        return self.attr == other.attr\n\n    def __lt__(self, other):\n        return self.attr < other.attr\n\n    # others similar`,
                                    explanations: [
                                        "Each method takes self and other.",
                                        "Return True/False or NotImplemented if comparison isn't supported.",
                                        "If NotImplemented is returned for both operands, Python raises TypeError.",
                                        "For total ordering, implement all four ordering methods or use @total_ordering."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Class with total ordering using @total_ordering",
                                codeExamples: [
                                    {
                                        description: "Version class for semantic versioning",
                                        code: `from functools import total_ordering\n\n@total_ordering\nclass Version:\n    def __init__(self, major, minor, patch):\n        self.major = major\n        self.minor = minor\n        self.patch = patch\n\n    def __eq__(self, other):\n        if not isinstance(other, Version):\n            return NotImplemented\n        return (self.major, self.minor, self.patch) == (other.major, other.minor, other.patch)\n\n    def __lt__(self, other):\n        if not isinstance(other, Version):\n            return NotImplemented\n        return (self.major, self.minor, self.patch) < (other.major, other.minor, other.patch)\n\n    def __repr__(self):\n        return f"Version({self.major}, {self.minor}, {self.patch})"\n\nv1 = Version(1, 2, 3)\nv2 = Version(1, 3, 0)\nprint(v1 < v2)   # True\nprint(v1 >= v2)  # False\nprint(v1 == Version(1,2,3))  # True\nprint(v1 != v2)  # True`,
                                        explanations: [
                                            "@total_ordering automatically generates __le__, __gt__, __ge__ from __eq__ and __lt__.",
                                            "__eq__ and __lt__ check type and return NotImplemented if not Version.",
                                            "Tuples are compared element-wise, giving correct ordering.",
                                            "Outputs show comparisons."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `True\nFalse\nTrue\nTrue`,
                                    explanations: [
                                        "v1 < v2 because 1.2.3 < 1.3.0.",
                                        "v1 >= v2 is false.",
                                        "Equality works.",
                                        "Inequality generated by total_ordering."
                                    ]
                                },
                                explanations: [
                                    "total_ordering reduces boilerplate.",
                                    "Returning NotImplemented for wrong types is good practice."
                                ]
                            },
                            {
                                description: "Equality without ordering",
                                codeExamples: [
                                    {
                                        description: "Person class with __eq__ only",
                                        code: `# Example: Person equality by ID\nclass Person:\n    def __init__(self, id, name):\n        self.id = id\n        self.name = name\n\n    def __eq__(self, other):\n        if not isinstance(other, Person):\n            return NotImplemented\n        return self.id == other.id\n\n    def __hash__(self):\n        return hash(self.id)\n\np1 = Person(1, "Alice")\np2 = Person(1, "Bob")\np3 = Person(2, "Alice")\nprint(p1 == p2)  # True, same id\nprint(p1 == p3)  # False\n# p1 < p2 would raise TypeError because no ordering`,
                                        explanations: [
                                            "Equality based solely on id.",
                                            "__hash__ consistent with __eq__ (same id => same hash).",
                                            "No ordering methods, so <, >, etc. raise TypeError.",
                                            "Objects can be used in sets/dicts because __hash__ defined."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `True\nFalse`,
                                    explanations: [
                                        "p1 and p2 have same id, so equal.",
                                        "p3 different id."
                                    ]
                                },
                                explanations: [
                                    "If you override __eq__, also override __hash__ to keep objects hashable.",
                                    "You can implement equality without full ordering."
                                ]
                            },
                            {
                                description: "Comparing with different types",
                                codeExamples: [
                                    {
                                        description: "Returning NotImplemented",
                                        code: `# Example: Safe comparison with NotImplemented\nclass Temperature:\n    def __init__(self, celsius):\n        self.celsius = celsius\n\n    def __eq__(self, other):\n        if isinstance(other, Temperature):\n            return self.celsius == other.celsius\n        elif isinstance(other, (int, float)):\n            return self.celsius == other\n        else:\n            return NotImplemented\n\n    def __repr__(self):\n        return f"Temperature({self.celsius})"\n\nt = Temperature(25)\nprint(t == 25)   # True\nprint(t == "25") # False (not equal, but no error)\nprint(t == Temperature(25))  # True`,
                                        explanations: [
                                            "__eq__ handles Temperature, numeric, and returns NotImplemented for other types.",
                                            "When comparing with str, NotImplemented is returned, then Python tries reflected, also NotImplemented, so final result is False (not error).",
                                            "This avoids TypeError for unsupported types."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `True\nFalse\nTrue`,
                                    explanations: [
                                        "Equal to numeric 25.",
                                        "Not equal to string '25'.",
                                        "Equal to another Temperature."
                                    ]
                                },
                                explanations: [
                                    "Returning NotImplemented allows Python to try other options and eventually return False instead of raising error.",
                                    "Good for interoperability."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Comparing version numbers in package management.",
                            "Sorting employees by salary or name.",
                            "Implementing equality for database entities based on primary key.",
                            "Priority queues where objects have custom comparison.",
                            "Geometric shapes compared by area or perimeter."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Overriding __eq__ without __hash__ makes object unhashable",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __eq__(self, other):\n        return self.x == other.x and self.y == other.y\n\np = Point(1,2)\nprint(hash(p))  # TypeError: unhashable type: 'Point'`,
                                        explanations: [
                                            "When __eq__ is defined, Python sets __hash__ to None unless explicitly defined.",
                                            "Trying to hash raises TypeError."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __eq__(self, other):\n        return self.x == other.x and self.y == other.y\n\n    def __hash__(self):\n        return hash((self.x, self.y))\n\np = Point(1,2)\nprint(hash(p))  # works`,
                                        explanations: [
                                            "Define __hash__ consistent with __eq__."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always implement __hash__ when you implement __eq__ if you want hashability.",
                                    "Hash should be based on same fields used for equality."
                                ]
                            },
                            {
                                description: "Not returning NotImplemented for unsupported types causing TypeError",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyNumber:\n    def __init__(self, value):\n        self.value = value\n\n    def __lt__(self, other):\n        return self.value < other.value  # will fail if other lacks value\n\nn = MyNumber(5)\nprint(n < "abc")  # AttributeError: 'str' object has no attribute 'value'`,
                                        explanations: [
                                            "The method assumes other has .value attribute.",
                                            "If other is str, AttributeError instead of graceful comparison."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyNumber:\n    def __init__(self, value):\n        self.value = value\n\n    def __lt__(self, other):\n        if not isinstance(other, MyNumber):\n            return NotImplemented\n        return self.value < other.value\n\nn = MyNumber(5)\nprint(n < "abc")  # False (after trying reflected, no error)`,
                                        explanations: [
                                            "Return NotImplemented for unsupported types.",
                                            "Python will try other.__gt__ or compare, ultimately returning False."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always check type and return NotImplemented when not supported."
                                ]
                            },
                            {
                                description: "Inconsistent ordering methods",
                                codeExamples: [
                                    {
                                        description: "Incorrect (partial ordering causing issues)",
                                        code: `class Data:\n    def __init__(self, value):\n        self.value = value\n\n    def __eq__(self, other):\n        return self.value == other.value\n\n    def __lt__(self, other):\n        return self.value < other.value\n\n    # missing __le__, __gt__, __ge__\n\nd1 = Data(5)\nd2 = Data(5)\nprint(d1 <= d2)  # TypeError: '<=' not supported`,
                                        explanations: [
                                            "Only __eq__ and __lt__ defined; <= tries __le__ which is missing.",
                                            "Python cannot infer <= from < and == automatically (unless using total_ordering)."
                                        ]
                                    },
                                    {
                                        description: "Correct (using @total_ordering)",
                                        code: `from functools import total_ordering\n@total_ordering\nclass Data:\n    def __init__(self, value):\n        self.value = value\n\n    def __eq__(self, other):\n        return self.value == other.value\n\n    def __lt__(self, other):\n        return self.value < other.value\n\nd1 = Data(5)\nd2 = Data(5)\nprint(d1 <= d2)  # True`,
                                        explanations: [
                                            "@total_ordering generates the missing methods."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Use total_ordering to ensure all comparison methods are available."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Rich Comparison Methods - https://docs.python.org/3/reference/datamodel.html#object.__lt__",
                            "Python Official Documentation - functools.total_ordering - https://docs.python.org/3/library/functools.html#functools.total_ordering",
                            "Python Official Documentation - __hash__ - https://docs.python.org/3/reference/datamodel.html#object.__hash__"
                        ]
                    }
                ]
            },
            {
                title: "Arithmetic Operator Methods (__add__, __sub__, __mul__, etc.)",
                definitions: [
                    "Arithmetic operator methods define how objects respond to arithmetic operators such as +, -, *, /, //, %, **.",
                    "These methods are called when the corresponding operator is used between two objects. For binary operators, there are three variants: standard (__add__), reflected (__radd__) for when the left operand doesn't support the operation, and in-place (__iadd__) for augmented assignment (+=).",
                    "These methods let you make your objects work with math symbols. For example, you can define what happens when you add two custom vector objects with '+'."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for arithmetic methods",
                                    code: `class MyClass:\n    def __add__(self, other):\n        # return result of self + other\n        return new_object\n\n    def __radd__(self, other):\n        # reflected: called when other + self and other doesn't implement __add__\n        return new_object\n\n    def __iadd__(self, other):\n        # in-place: self += other\n        # modify self or return new; should return self usually\n        return self`,
                                    explanations: [
                                        "__add__ defines self + other.",
                                        "__radd__ is called when the left operand's __add__ returns NotImplemented.",
                                        "__iadd__ is used for +=; if not defined, Python falls back to __add__.",
                                        "All should return an object (usually a new instance for standard ops, self for in-place).",
                                        "Return NotImplemented if operation with other type is unsupported."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Vector addition and scalar multiplication",
                                codeExamples: [
                                    {
                                        description: "2D Vector class with __add__ and __mul__",
                                        code: `# Example: Vector class with arithmetic\nclass Vector:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __add__(self, other):\n        if isinstance(other, Vector):\n            return Vector(self.x + other.x, self.y + other.y)\n        return NotImplemented\n\n    def __mul__(self, scalar):\n        if isinstance(scalar, (int, float)):\n            return Vector(self.x * scalar, self.y * scalar)\n        return NotImplemented\n\n    def __rmul__(self, scalar):\n        # scalar * vector\n        return self.__mul__(scalar)\n\n    def __repr__(self):\n        return f"Vector({self.x}, {self.y})"\n\nv1 = Vector(1, 2)\nv2 = Vector(3, 4)\nv3 = v1 + v2\nprint(v3)          # Vector(4, 6)\nv4 = v1 * 3\nprint(v4)          # Vector(3, 6)\nv5 = 2 * v1\nprint(v5)          # Vector(2, 4) via __rmul__`,
                                        explanations: [
                                            "__add__ checks type and returns new Vector.",
                                            "__mul__ handles scalar multiplication; returns new Vector.",
                                            "__rmul__ enables scalar * vector by delegating to __mul__.",
                                            "Outputs show vector results."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Vector(4, 6)\nVector(3, 6)\nVector(2, 4)`,
                                    explanations: [
                                        "v1+v2 = (1+3, 2+4).",
                                        "v1*3 = (3,6).",
                                        "2*v1 uses __rmul__."
                                    ]
                                },
                                explanations: [
                                    "This pattern is common for mathematical objects.",
                                    "Reflected method ensures commutative-like behavior."
                                ]
                            },
                            {
                                description: "In-place addition with __iadd__",
                                codeExamples: [
                                    {
                                        description: "Mutable number with in-place add",
                                        code: `# Example: In-place arithmetic\nclass Accumulator:\n    def __init__(self, value=0):\n        self.value = value\n\n    def __iadd__(self, other):\n        if isinstance(other, (int, float)):\n            self.value += other\n            return self\n        return NotImplemented\n\n    def __repr__(self):\n        return f"Accumulator({self.value})"\n\nacc = Accumulator(10)\nacc += 5\nprint(acc)  # Accumulator(15)`,
                                        explanations: [
                                            "__iadd__ modifies self.value and returns self.",
                                            "The augmented assignment uses __iadd__; if not defined, Python would fall back to __add__ and reassign.",
                                            "Returning self is important so that acc remains the same object."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Accumulator(15)`,
                                    explanations: [
                                        "Value incremented to 15."
                                    ]
                                },
                                explanations: [
                                    "In-place methods should return self to maintain identity."
                                ]
                            },
                            {
                                description: "Handling unsupported types with NotImplemented",
                                codeExamples: [
                                    {
                                        description: "Safe addition with type check",
                                        code: `# Example: Only add with same type\nclass Distance:\n    def __init__(self, meters):\n        self.meters = meters\n\n    def __add__(self, other):\n        if isinstance(other, Distance):\n            return Distance(self.meters + other.meters)\n        return NotImplemented\n\n    def __repr__(self):\n        return f"Distance({self.meters}m)"\n\nd1 = Distance(100)\nd2 = Distance(200)\nprint(d1 + d2)          # Distance(300m)\nprint(d1 + 5)           # TypeError after both return NotImplemented`,
                                        explanations: [
                                            "__add__ returns NotImplemented for non-Distance.",
                                            "For d1+5, __add__ returns NotImplemented, then Python tries int.__radd__ (not defined for Distance), resulting in TypeError.",
                                            "This prevents silently wrong results."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Distance(300m)\nTypeError: unsupported operand type(s) for +: 'Distance' and 'int'`,
                                    explanations: [
                                        "First print works.",
                                        "Second raises TypeError as intended."
                                    ]
                                },
                                explanations: [
                                    "Returning NotImplemented is the correct way to indicate unsupported operation."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Mathematical libraries for complex numbers, matrices, vectors.",
                            "Date and time arithmetic (e.g., timedelta).",
                            "Custom numeric types with fixed precision.",
                            "Implementing units (meters, kilograms) with conversion.",
                            "String-like objects with concatenation."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Not returning NotImplemented for unsupported types",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyNum:\n    def __add__(self, other):\n        return MyNum(self.val + other.val)  # assumes other has val\n\na = MyNum(5)\nprint(a + 10)  # AttributeError`,
                                        explanations: [
                                            "If other doesn't have val attribute, error.",
                                            "Should return NotImplemented to allow reflected or raise TypeError gracefully."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyNum:\n    def __add__(self, other):\n        if isinstance(other, MyNum):\n            return MyNum(self.val + other.val)\n        return NotImplemented\n\na = MyNum(5)\nprint(a + 10)  # TypeError, but clear`,
                                        explanations: [
                                            "Check type and return NotImplemented."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always check types and return NotImplemented."
                                ]
                            },
                            {
                                description: "Forgetting to return self in __iadd__",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class Counter:\n    def __init__(self):\n        self.count = 0\n\n    def __iadd__(self, inc):\n        self.count += inc\n        # forgot to return self\n\nc = Counter()\nc += 1\nprint(c)  # None`,
                                        explanations: [
                                            "If __iadd__ returns None, Python assigns None to c.",
                                            "c becomes None, causing issues later."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class Counter:\n    def __init__(self):\n        self.count = 0\n\n    def __iadd__(self, inc):\n        self.count += inc\n        return self\n\nc = Counter()\nc += 1\nprint(c.count)  # 1`,
                                        explanations: [
                                            "Return self so c remains the object."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "In-place methods must return self."
                                ]
                            },
                            {
                                description: "Not implementing reflected method when necessary",
                                codeExamples: [
                                    {
                                        description: "Incorrect (scalar * vector fails)",
                                        code: `class Vector:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __mul__(self, scalar):\n        return Vector(self.x*scalar, self.y*scalar)\n\nv = Vector(1,2)\nprint(2 * v)  # TypeError`,
                                        explanations: [
                                            "2 * v calls int.__mul__ which doesn't know Vector, returns NotImplemented, then Python tries v.__rmul__, but it's not defined, so TypeError."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class Vector:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __mul__(self, scalar):\n        return Vector(self.x*scalar, self.y*scalar)\n\n    def __rmul__(self, scalar):\n        return self.__mul__(scalar)\n\nv = Vector(1,2)\nprint(2 * v)  # Vector(2,4)`,
                                        explanations: [
                                            "__rmul__ handles reflected multiplication."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Implement reflected methods for commutative operations."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Emulating numeric types - https://docs.python.org/3/reference/datamodel.html#emulating-numeric-types",
                            "Python Official Documentation - Operator overloading - https://docs.python.org/3/reference/datamodel.html#special-method-names",
                            "PEP 8 - Style Guide (operators) - https://peps.python.org/pep-0008/"
                        ]
                    }
                ]
            },
            {
                title: "Container/Sequence Methods (__getitem__, __setitem__, __delitem__, __contains__)",
                definitions: [
                    "Container methods allow objects to emulate sequence or mapping behavior, supporting indexing, assignment, deletion, and membership testing.",
                    "__getitem__(self, key) is called for obj[key]; __setitem__(self, key, value) for obj[key] = value; __delitem__(self, key) for del obj[key]; __contains__(self, item) for item in obj. These methods are part of Python's protocol for container types.",
                    "These methods let your object act like a list or dictionary, so you can use square brackets to get or set items, and use 'in' to check membership."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for container methods",
                                    code: `class MyContainer:\n    def __getitem__(self, key):\n        # return value for key (index, slice, or custom)\n        return value\n\n    def __setitem__(self, key, value):\n        # assign value to key\n        pass\n\n    def __delitem__(self, key):\n        # delete item at key\n        pass\n\n    def __contains__(self, item):\n        # return True if item is in container, else False\n        return bool`,
                                    explanations: [
                                        "key can be an integer, slice, or any hashable object depending on design.",
                                        "For sequences, __getitem__ should handle int and slice.",
                                        "For mappings, key is typically a hashable.",
                                        "__contains__ can delegate to __iter__ or __getitem__.",
                                        "These methods are used by Python's syntax ([] and in)."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Custom list-like class with indexing and slicing",
                                codeExamples: [
                                    {
                                        description: "Simple sequence class",
                                        code: `# Example: Custom sequence\nclass MyList:\n    def __init__(self, data):\n        self._data = list(data)\n\n    def __getitem__(self, index):\n        return self._data[index]\n\n    def __setitem__(self, index, value):\n        self._data[index] = value\n\n    def __delitem__(self, index):\n        del self._data[index]\n\n    def __len__(self):\n        return len(self._data)\n\n    def __repr__(self):\n        return repr(self._data)\n\nml = MyList([1,2,3])\nprint(ml[1])       # 2\nml[1] = 10\nprint(ml)          # [1, 10, 3]\ndel ml[0]\nprint(ml)          # [10, 3]\nprint(len(ml))     # 2\nprint(2 in ml)     # False`,
                                        explanations: [
                                            "Delegates to internal list _data.",
                                            "Supports indexing, assignment, deletion, len, membership (via __iter__ if defined, but Python falls back to __getitem__).",
                                            "Outputs demonstrate operations."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `2\n[1, 10, 3]\n[10, 3]\n2\nFalse`,
                                    explanations: [
                                        "Index 1 is 2.",
                                        "After assignment, list changes.",
                                        "After deletion, first element removed.",
                                        "len works.",
                                        "2 not in list, so False."
                                    ]
                                },
                                explanations: [
                                    "This pattern is useful when wrapping or extending existing sequence types."
                                ]
                            },
                            {
                                description: "Custom mapping with __getitem__ and __setitem__",
                                codeExamples: [
                                    {
                                        description: "Case-insensitive dictionary",
                                        code: `# Example: Case-insensitive dict\nclass CaseInsensitiveDict:\n    def __init__(self):\n        self._store = {}\n\n    def __getitem__(self, key):\n        return self._store[key.lower()]\n\n    def __setitem__(self, key, value):\n        self._store[key.lower()] = value\n\n    def __delitem__(self, key):\n        del self._store[key.lower()]\n\n    def __contains__(self, key):\n        return key.lower() in self._store\n\n    def __repr__(self):\n        return repr(self._store)\n\nd = CaseInsensitiveDict()\nd["Name"] = "Alice"\nprint(d["name"])  # Alice\nprint("NAME" in d) # True\nprint(d)          # {'name': 'Alice'}`,
                                        explanations: [
                                            "Keys are lowercased for storage.",
                                            "All methods ensure case-insensitivity.",
                                            "Membership test uses lowercased key.",
                                            "Output shows retrieval and containment."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Alice\nTrue\n{'name': 'Alice'}`,
                                    explanations: [
                                        "d['name'] retrieves value stored under 'name'.",
                                        "'NAME' in d is True.",
                                        "Internal storage uses lowercase key."
                                    ]
                                },
                                explanations: [
                                    "Custom mappings can enforce normalization of keys.",
                                    "This is a real-world use case."
                                ]
                            },
                            {
                                description: "Handling slices in __getitem__",
                                codeExamples: [
                                    {
                                        description: "Support slicing",
                                        code: `# Example: Slicing support\nclass Sliceable:\n    def __init__(self, data):\n        self.data = data\n\n    def __getitem__(self, key):\n        if isinstance(key, slice):\n            return self.data[key]\n        elif isinstance(key, int):\n            return self.data[key]\n        else:\n            raise TypeError("Invalid key type")\n\n    def __repr__(self):\n        return repr(self.data)\n\ns = Sliceable([0,1,2,3,4,5])\nprint(s[2:5])   # [2,3,4]\nprint(s[3])     # 3`,
                                        explanations: [
                                            "Checks if key is slice or int.",
                                            "Delegates to underlying list.",
                                            "Supports slicing as expected."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `[2, 3, 4]\n3`,
                                    explanations: [
                                        "Slice 2:5 returns [2,3,4].",
                                        "Index 3 returns 3."
                                    ]
                                },
                                explanations: [
                                    "To support slicing, handle slice objects explicitly."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Implementing custom collections like stacks, queues, heaps.",
                            "Creating proxy objects that intercept access to underlying data.",
                            "Building lazy-loading sequences that compute items on demand.",
                            "Wrapping external data sources (e.g., database rows) as sequences.",
                            "Implementing sparse arrays or matrices."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Not handling slice in __getitem__ when expecting indexing only",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MySeq:\n    def __getitem__(self, index):\n        return self.data[index]  # if index is slice, may work for list but not for custom\n\n# If data is not sliceable, error`,
                                        explanations: [
                                            "If self.data doesn't support slices, error occurs.",
                                            "Should handle slice explicitly."
                                        ]
                                    },
                                    {
                                        description: "Correct (handling both)",
                                        code: `class MySeq:\n    def __getitem__(self, key):\n        if isinstance(key, slice):\n            # handle slice\n            return [self.data[i] for i in range(*key.indices(len(self.data)))]\n        else:\n            return self.data[key]`,
                                        explanations: [
                                            "Properly handle slice objects."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Be aware that Python passes slice objects for slicing, not just integers."
                                ]
                            },
                            {
                                description: "Raising wrong exception for missing key",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyDict:\n    def __getitem__(self, key):\n        if key not in self._data:\n            raise ValueError("Missing key")  # should be KeyError\n        return self._data[key]\n\nd = MyDict()\ntry:\n    d["x"]\nexcept KeyError:\n    print("Caught KeyError")\n# This will not catch because ValueError raised`,
                                        explanations: [
                                            "Python conventions expect KeyError for mapping lookup failure.",
                                            "If ValueError is raised, code expecting KeyError breaks."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyDict:\n    def __getitem__(self, key):\n        if key not in self._data:\n            raise KeyError(key)\n        return self._data[key]\n\nd = MyDict()\ntry:\n    d["x"]\nexcept KeyError:\n    print("Caught KeyError")`,
                                        explanations: [
                                            "Raise KeyError as expected."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Follow Python's exception conventions for container types."
                                ]
                            },
                            {
                                description: "Forgetting __contains__ causing unexpected behavior",
                                codeExamples: [
                                    {
                                        description: "Incorrect (membership test falls back to iteration, maybe slow)",
                                        code: `class LargeCollection:\n    def __getitem__(self, index):\n        # expensive lookup\n        return ...\n    def __iter__(self):\n        # iteration may be expensive\n        ...\n    # no __contains__ defined\n\n# 'item in collection' will iterate, possibly O(n)`,
                                        explanations: [
                                            "If __contains__ not defined, Python falls back to __iter__ then __getitem__.",
                                            "For large collections, this can be inefficient."
                                        ]
                                    },
                                    {
                                        description: "Correct (implement __contains__)",
                                        code: `class LargeCollection:\n    def __contains__(self, item):\n        # efficient O(1) or O(log n) check\n        return item in self._set  # suppose internal set\n\n    def __getitem__(self, index):\n        ...`,
                                        explanations: [
                                            "Provide optimized __contains__ for fast membership tests."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Implement __contains__ for efficient membership testing when possible."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Emulating container types - https://docs.python.org/3/reference/datamodel.html#emulating-container-types",
                            "Python Official Documentation - __getitem__ - https://docs.python.org/3/reference/datamodel.html#object.__getitem__",
                            "Python Official Documentation - collections.abc - https://docs.python.org/3/library/collections.abc.html"
                        ]
                    }
                ]
            },
            {
                title: "Iteration Methods (__iter__, __next__)",
                definitions: [
                    "Iteration methods allow objects to be used in for loops and other iteration contexts. An object is iterable if it defines __iter__() returning an iterator. An iterator defines __next__() to return the next item and raises StopIteration when exhausted.",
                    "__iter__(self) should return an iterator object (which itself defines __next__). __next__(self) returns the next value or raises StopIteration. An object can be both iterable and iterator if __iter__ returns self and it defines __next__.",
                    "These methods let your object be used in a for loop. Think of an iterator as a bookmark that remembers where you are in a sequence, and you can ask for the next item until there are none."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for iterable and iterator",
                                    code: `class MyIterable:\n    def __iter__(self):\n        # return an iterator object\n        return MyIterator()\n\nclass MyIterator:\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        # return next item or raise StopIteration\n        if no_more_items:\n            raise StopIteration\n        return item`,
                                    explanations: [
                                        "MyIterable is iterable because it has __iter__.",
                                        "MyIterator is an iterator because it has __iter__ (returns self) and __next__.",
                                        "The for loop calls __iter__ on the iterable to get an iterator, then repeatedly calls __next__.",
                                        "When __next__ raises StopIteration, the loop ends."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Custom iterator for counting down",
                                codeExamples: [
                                    {
                                        description: "Countdown iterator",
                                        code: `# Example: Countdown iterator\nclass Countdown:\n    def __init__(self, start):\n        self.current = start\n\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        if self.current < 0:\n            raise StopIteration\n        val = self.current\n        self.current -= 1\n        return val\n\ncd = Countdown(3)\nfor num in cd:\n    print(num)\n# Output: 3 2 1 0`,
                                        explanations: [
                                            "Countdown is an iterator (__iter__ returns self, __next__ defined).",
                                            "__next__ decrements current and returns previous value until negative.",
                                            "The for loop automatically calls __next__ and catches StopIteration."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `3\n2\n1\n0`,
                                    explanations: [
                                        "Numbers printed from 3 down to 0."
                                    ]
                                },
                                explanations: [
                                    "This is a simple custom iterator.",
                                    "The object itself maintains state."
                                ]
                            },
                            {
                                description: "Separate iterable and iterator",
                                codeExamples: [
                                    {
                                        description: "Range-like iterable",
                                        code: `# Example: Iterable that returns new iterator each time\nclass MyRange:\n    def __init__(self, n):\n        self.n = n\n\n    def __iter__(self):\n        return MyRangeIterator(self.n)\n\nclass MyRangeIterator:\n    def __init__(self, n):\n        self.n = n\n        self.i = 0\n\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        if self.i >= self.n:\n            raise StopIteration\n        val = self.i\n        self.i += 1\n        return val\n\nr = MyRange(3)\nfor x in r:\n    print(x)\nfor x in r:\n    print(x)  # works again because new iterator each time`,
                                        explanations: [
                                            "MyRange is iterable but not iterator; each __iter__ call creates a new MyRangeIterator.",
                                            "This allows repeated iteration.",
                                            "The iterator maintains its own index."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `0\n1\n2\n0\n1\n2`,
                                    explanations: [
                                        "First loop prints 0,1,2.",
                                        "Second loop prints again because new iterator."
                                    ]
                                },
                                explanations: [
                                    "This pattern is preferable for multi-use iterables.",
                                    "Built-in range is implemented similarly."
                                ]
                            },
                            {
                                description: "Using generators instead of manual iterator",
                                codeExamples: [
                                    {
                                        description: "Generator function as iterator",
                                        code: `# Example: Generator function\ndef fibonacci(limit):\n    a, b = 0, 1\n    count = 0\n    while count < limit:\n        yield a\n        a, b = b, a + b\n        count += 1\n\nfib = fibonacci(5)\nfor num in fib:\n    print(num)`,
                                        explanations: [
                                            "A function with yield is a generator, which automatically implements __iter__ and __next__.",
                                            "No need to define classes.",
                                            "The for loop consumes the generator."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `0\n1\n1\n2\n3`,
                                    explanations: [
                                        "First 5 Fibonacci numbers."
                                    ]
                                },
                                explanations: [
                                    "Generators simplify iterator creation.",
                                    "They handle state and StopIteration automatically."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Reading large files line by line without loading all into memory.",
                            "Streaming data from network or sensors.",
                            "Generating infinite sequences like primes or random numbers.",
                            "Implementing custom tree traversal (pre-order, in-order).",
                            "Lazy evaluation pipelines."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to raise StopIteration",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class BadIterator:\n    def __init__(self):\n        self.i = 0\n    def __iter__(self):\n        return self\n    def __next__(self):\n        self.i += 1\n        return self.i - 1\n# Infinite loop, never raises StopIteration\n\n# for x in BadIterator():  # infinite loop`,
                                        explanations: [
                                            "__next__ never raises StopIteration, so for loop runs forever.",
                                            "Must have a termination condition."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class GoodIterator:\n    def __init__(self, max):\n        self.max = max\n        self.i = 0\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.i >= self.max:\n            raise StopIteration\n        val = self.i\n        self.i += 1\n        return val\n\nfor x in GoodIterator(3):\n    print(x)  # 0,1,2`,
                                        explanations: [
                                            "Termination condition raises StopIteration."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Ensure __next__ eventually raises StopIteration."
                                ]
                            },
                            {
                                description: "Using iterator after exhaustion",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `it = iter([1,2,3])\nprint(next(it))  # 1\nprint(next(it))  # 2\nprint(next(it))  # 3\nprint(next(it))  # StopIteration\n# If you try to loop again, nothing happens because iterator is exhausted`,
                                        explanations: [
                                            "Iterators are single-use.",
                                            "After StopIteration, the iterator is done."
                                        ]
                                    },
                                    {
                                        description: "Correct (if you need reuse, use iterable)",
                                        code: `lst = [1,2,3]\nfor x in lst:\n    print(x)\nfor x in lst:\n    print(x)  # works because list is iterable, not iterator`,
                                        explanations: [
                                            "Lists return new iterator each time."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "If you need to iterate multiple times, use an iterable, not an iterator."
                                ]
                            },
                            {
                                description: "Modifying collection during iteration",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `lst = [1,2,3]\nfor x in lst:\n    if x == 2:\n        lst.remove(x)\nprint(lst)  # [1,3] but may skip elements`,
                                        explanations: [
                                            "Removing during iteration can skip elements or cause runtime error.",
                                            "Unsafe."
                                        ]
                                    },
                                    {
                                        description: "Correct (iterate over copy)",
                                        code: `lst = [1,2,3]\nfor x in lst[:]:\n    if x == 2:\n        lst.remove(x)\nprint(lst)  # [1,3]`,
                                        explanations: [
                                            "Iterate over a copy."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Never modify a collection while iterating over it."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Iterator Types - https://docs.python.org/3/library/stdtypes.html#iterator-types",
                            "Python Official Documentation - __iter__ and __next__ - https://docs.python.org/3/reference/datamodel.html#object.__iter__",
                            "Python Official Documentation - Generators - https://docs.python.org/3/tutorial/classes.html#generators"
                        ]
                    }
                ]
            },
            {
                title: "Context Manager Methods (__enter__, __exit__)",
                definitions: [
                    "Context manager methods allow objects to be used with the 'with' statement, providing setup and teardown actions around a block of code.",
                    "__enter__(self) is called when entering the with block; its return value is bound to the optional 'as' variable. __exit__(self, exc_type, exc_val, exc_tb) is called when exiting the block, whether normally or via exception. If __exit__ returns True, an exception is suppressed.",
                    "These methods let you do things like automatically open and close a file, or acquire and release a lock, just by using 'with'."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for context manager",
                                    code: `class MyContextManager:\n    def __enter__(self):\n        # acquire resource, perform setup\n        return resource_or_self\n\n    def __exit__(self, exc_type, exc_val, exc_tb):\n        # release resource, cleanup\n        # return False (or None) to propagate exceptions, True to suppress\n        return False`,
                                    explanations: [
                                        "__enter__ runs before the with block; it can return an object to be assigned to 'as' variable.",
                                        "__exit__ runs after the block, even if an exception occurred.",
                                        "The parameters to __exit__ are exception type, value, and traceback (None if no exception).",
                                        "Returning True from __exit__ suppresses the exception; returning False or None propagates it."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Custom file-like context manager",
                                codeExamples: [
                                    {
                                        description: "Simulate file open/close",
                                        code: `# Example: File-like context manager\nclass FileManager:\n    def __init__(self, filename, mode):\n        self.filename = filename\n        self.mode = mode\n        self.file = None\n\n    def __enter__(self):\n        print(f"Opening {self.filename}")\n        self.file = open(self.filename, self.mode)\n        return self.file\n\n    def __exit__(self, exc_type, exc_val, exc_tb):\n        print("Closing file")\n        if self.file:\n            self.file.close()\n        return False\n\nwith FileManager("test.txt", "w") as f:\n    f.write("Hello")\n    print("Wrote to file")\n# After with, file is closed`,
                                        explanations: [
                                            "__enter__ opens the file and returns the file object.",
                                            "The with block writes to the file.",
                                            "__exit__ closes the file, even if an exception occurred.",
                                            "The print statements show the sequence."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Opening test.txt\nWrote to file\nClosing file`,
                                    explanations: [
                                        "Enter first, then block, then exit."
                                    ]
                                },
                                explanations: [
                                    "This is the standard pattern for resource management.",
                                    "It ensures file is closed."
                                ]
                            },
                            {
                                description: "Suppressing exceptions with __exit__",
                                codeExamples: [
                                    {
                                        description: "Context manager that ignores errors",
                                        code: `# Example: Ignore errors in block\nclass IgnoreErrors:\n    def __enter__(self):\n        return self\n\n    def __exit__(self, exc_type, exc_val, exc_tb):\n        if exc_type is not None:\n            print(f"Ignoring error: {exc_val}")\n            return True  # suppress exception\n        return False\n\nwith IgnoreErrors():\n    x = 1 / 0  # ZeroDivisionError\n    print("This won't print")\nprint("Program continues")`,
                                        explanations: [
                                            "__exit__ checks if exception occurred (exc_type not None).",
                                            "Prints message and returns True to suppress the ZeroDivisionError.",
                                            "The code after the with block executes normally."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Ignoring error: division by zero\nProgram continues`,
                                    explanations: [
                                        "The exception is caught and suppressed; program continues."
                                    ]
                                },
                                explanations: [
                                    "Returning True from __exit__ suppresses exceptions.",
                                    "Useful for optional error handling."
                                ]
                            },
                            {
                                description: "Using contextlib.contextmanager for simpler implementation",
                                codeExamples: [
                                    {
                                        description: "Timer context manager with generator",
                                        code: `# Example: Timer using contextmanager\nimport time\nfrom contextlib import contextmanager\n\n@contextmanager\ndef timer():\n    start = time.time()\n    yield\n    end = time.time()\n    print(f"Elapsed: {end - start} seconds")\n\nwith timer():\n    time.sleep(1)\n    print("Inside block")`,
                                        explanations: [
                                            "The decorated generator is a context manager.",
                                            "Code before yield is __enter__, code after yield is __exit__.",
                                            "The yield can optionally provide a value to 'as'."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Inside block\nElapsed: 1.00xxxx seconds`,
                                    explanations: [
                                        "Block executes first, then exit code prints elapsed time."
                                    ]
                                },
                                explanations: [
                                    "contextlib.contextmanager simplifies creating context managers.",
                                    "No need to define a class."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "File handling: open/close files automatically.",
                            "Database connections: commit/rollback transactions.",
                            "Thread locks: acquire/release locks.",
                            "Temporary resources that need cleanup.",
                            "Timing or profiling code blocks."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to return self or resource from __enter__",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class CM:\n    def __enter__(self):\n        print("enter")\n        # no return\n    def __exit__(self, *args):\n        print("exit")\n        return False\n\nwith CM() as x:\n    print(x)  # None`,
                                        explanations: [
                                            "__enter__ returns None, so x is None.",
                                            "Might be okay, but if you need the resource, you must return it."
                                        ]
                                    },
                                    {
                                        description: "Correct (returning self)",
                                        code: `class CM:\n    def __enter__(self):\n        print("enter")\n        return self\n    def __exit__(self, *args):\n        print("exit")\n        return False\n\nwith CM() as x:\n    print(x is not None)  # True`,
                                        explanations: [
                                            "Return self to assign to as variable."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Return the appropriate object from __enter__."
                                ]
                            },
                            {
                                description: "__exit__ not returning False or None, causing suppression",
                                codeExamples: [
                                    {
                                        description: "Incorrect (accidentally suppressing exceptions)",
                                        code: `class CM:\n    def __enter__(self):\n        return self\n    def __exit__(self, exc_type, exc_val, exc_tb):\n        print("exiting")\n        # forgot to return False; returns None, which is falsy, so okay.\n        # But if returns True accidentally, suppresses.\n\nclass BadCM:\n    def __enter__(self):\n        return self\n    def __exit__(self, exc_type, exc_val, exc_tb):\n        print("exiting")\n        return True  # always suppresses, even if not intended\n\nwith BadCM():\n    raise ValueError("test")  # suppressed!`,
                                        explanations: [
                                            "If __exit__ returns True, exceptions are swallowed, which can hide bugs.",
                                            "Only return True when you intentionally want to suppress."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class GoodCM:\n    def __enter__(self):\n        return self\n    def __exit__(self, exc_type, exc_val, exc_tb):\n        print("exiting")\n        return False  # propagate exceptions\n\nwith GoodCM():\n    # exception will propagate\n    pass`,
                                        explanations: [
                                            "Return False or None to propagate."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Be explicit about return value of __exit__."
                                ]
                            },
                            {
                                description: "Raising exception in __exit__ masks original exception",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class CM:\n    def __enter__(self):\n        return self\n    def __exit__(self, exc_type, exc_val, exc_tb):\n        raise RuntimeError("cleanup error")\n\nwith CM():\n    raise ValueError("original error")`,
                                        explanations: [
                                            "If __exit__ raises, it replaces the original exception, losing information.",
                                            "This is usually bad."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class CM:\n    def __exit__(self, exc_type, exc_val, exc_tb):\n        # handle cleanup, but don't raise unless absolutely necessary\n        return False\n\nwith CM():\n    raise ValueError("original error")\n# original error propagates`,
                                        explanations: [
                                            "Return False to propagate original exception."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Avoid raising in __exit__; if you must, use try/finally and log."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - __enter__ and __exit__ - https://docs.python.org/3/reference/datamodel.html#object.__enter__",
                            "Python Official Documentation - Context Manager Types - https://docs.python.org/3/library/stdtypes.html#context-manager-types",
                            "Python Official Documentation - contextlib - https://docs.python.org/3/library/contextlib.html"
                        ]
                    }
                ]
            },
            {
                title: "__call__ (Callable Objects)",
                definitions: [
                    "__call__ is a special method that allows an instance of a class to be called as if it were a function.",
                    "When __call__(self, *args, **kwargs) is defined, the instance becomes callable. Calling obj(*args, **kwargs) invokes obj.__call__(*args, **kwargs). This allows objects to maintain state while behaving like functions.",
                    "__call__ lets an object act like a function. You can 'call' the object using parentheses, and it runs the __call__ method."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for __call__",
                                    code: `class MyCallable:\n    def __init__(self, param):\n        self.param = param\n\n    def __call__(self, *args, **kwargs):\n        # function body\n        return result`,
                                    explanations: [
                                        "__call__ can accept any arguments.",
                                        "The instance can be called: obj(args).",
                                        "The method can access instance attributes (state).",
                                        "Return value can be anything."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Multiplier callable object",
                                codeExamples: [
                                    {
                                        description: "Callable that multiplies by a factor",
                                        code: `# Example: Multiplier callable\nclass Multiplier:\n    def __init__(self, factor):\n        self.factor = factor\n\n    def __call__(self, x):\n        return x * self.factor\n\ndouble = Multiplier(2)\ntriple = Multiplier(3)\nprint(double(5))  # 10\nprint(triple(5))  # 15`,
                                        explanations: [
                                            "Multiplier stores factor as state.",
                                            "Calling double(5) invokes __call__ with x=5, returns 5*2=10.",
                                            "Different instances have different factors."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `10\n15`,
                                    explanations: [
                                        "double multiplies by 2, triple by 3."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates callable objects with configurable behavior."
                                ]
                            },
                            {
                                description: "Callable with state (counter)",
                                codeExamples: [
                                    {
                                        description: "Counter callable",
                                        code: `# Example: Callable counter\nclass Counter:\n    def __init__(self):\n        self.count = 0\n\n    def __call__(self):\n        self.count += 1\n        return self.count\n\nc = Counter()\nprint(c())  # 1\nprint(c())  # 2\nprint(c())  # 3`,
                                        explanations: [
                                            "Each call increments and returns count.",
                                            "State persists between calls."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `1\n2\n3`,
                                    explanations: [
                                        "Counter increments each call."
                                    ]
                                },
                                explanations: [
                                    "Callable objects can maintain internal state, which plain functions cannot without global variables."
                                ]
                            },
                            {
                                description: "Using __call__ as decorator",
                                codeExamples: [
                                    {
                                        description: "Class-based decorator",
                                        code: `# Example: Decorator using __call__\nclass Logger:\n    def __init__(self, func):\n        self.func = func\n\n    def __call__(self, *args, **kwargs):\n        print(f"Calling {self.func.__name__}")\n        result = self.func(*args, **kwargs)\n        print(f"Returned {result}")\n        return result\n\n@Logger\ndef add(a, b):\n    return a + b\n\nprint(add(3, 4))`,
                                        explanations: [
                                            "Logger is used as a decorator; __init__ receives the function.",
                                            "When add is called, __call__ is invoked, logging before and after.",
                                            "It returns the original function's result."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Calling add\nReturned 7\n7`,
                                    explanations: [
                                        "Logging messages before and after, then result."
                                    ]
                                },
                                explanations: [
                                    "Class-based decorators use __call__ to wrap functions.",
                                    "They can maintain state across calls."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Implementing callbacks with configuration (e.g., event handlers).",
                            "Creating function objects with memoization (caching).",
                            "Building parametrized decorators.",
                            "Implementing policies or strategies that are callable.",
                            "Using callable objects in higher-order functions like map or filter."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to define __call__ when expecting callable",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyClass:\n    def __init__(self):\n        pass\n\nobj = MyClass()\nobj()  # TypeError: 'MyClass' object is not callable`,
                                        explanations: ["Without __call__, instances are not callable.","Trying to call raises TypeError."]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyClass:\n    def __call__(self):\n        print("Called")\n\nobj = MyClass()\nobj()  # Works`,
                                        explanations: ["Define __call__ to make instance callable."]
                                    }
                                ],
                                explanations: ["Ensure __call__ is defined if you intend to call instances."]
                            },
                            {
                                description: "Infinite recursion in __call__",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class RecursiveCall:\n    def __call__(self):\n        return self()  # calls itself infinitely\n\nr = RecursiveCall()\nr()  # RecursionError`,
                                        explanations: [
                                            "Calling self inside __call__ leads to infinite recursion.",
                                            "This is a bug; should call another function or do actual work."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class ProperCall:\n    def __call__(self):\n        return 42\n\np = ProperCall()\nprint(p())  # 42`,
                                        explanations: [
                                            "Return a value directly."
                                        ]
                                    }
                                ],
                                explanations: ["Do not call self inside __call__ unless you have a base case."]
                            },
                            {
                                description: "State leakage in callable objects",
                                codeExamples: [
                                    {
                                        description: "Incorrect (if unintended shared state)",
                                        code: `class Accumulator:\n    def __init__(self):\n        self.total = 0\n    def __call__(self, x):\n        self.total += x\n        return self.total\n\nacc = Accumulator()\nprint(acc(5))  # 5\nprint(acc(3))  # 8 (state accumulates)\n# If you wanted pure function, this is wrong.`,
                                        explanations: [
                                            "State persists between calls, which may not be intended if you expect a pure function.",
                                            "Could lead to bugs in multi-threaded contexts."
                                        ]
                                    },
                                    {
                                        description: "Correct (if pure function desired, use a function or reset state)",
                                        code: `def add(a, b):\n    return a + b\n\n# or if you need callable object without state, don't store mutable state.`,
                                        explanations: ["Plain functions are stateless."]
                                    }
                                ],
                                explanations: ["Be aware of state in callable objects; document it."]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - __call__ - https://docs.python.org/3/reference/datamodel.html#object.__call__",
                            "Python Official Documentation - Callable types - https://docs.python.org/3/library/stdtypes.html#callable-types",
                            "Python Official Documentation - Decorators - https://docs.python.org/3/glossary.html#term-decorator"
                        ]
                    }
                ]
            }
        ]
    }
]