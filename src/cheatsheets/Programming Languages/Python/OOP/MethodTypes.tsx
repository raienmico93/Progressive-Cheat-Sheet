import { type Components } from "../../../../components/Documentation";

export const PythonMethodTypes: Components[] =[
    {
        title: "Python Method Types",
        definitions: [
            "Method types in Python refer to the different kinds of functions defined within a class, each with distinct binding behavior and intended use: instance methods, class methods, static methods, property methods, and abstract methods.",
            "Technically, methods are functions defined in a class body. Instance methods receive the instance as the first argument (self), class methods receive the class (cls) and are decorated with @classmethod, static methods receive neither and are decorated with @staticmethod, property methods provide attribute access control via @property, and abstract methods (decorated with @abstractmethod) enforce subclass implementation.",
            "Methods are functions that belong to a class. Different types of methods decide what they automatically receive when called: instance methods get the object, class methods get the class, static methods get nothing special, property methods act like attributes, and abstract methods must be filled in by subclasses."
        ],
        lists: [
            {
                title: "Instance Methods",
                definitions: [
                    "Instance methods are the most common type of method in Python classes. They operate on an instance of the class and have access to instance attributes through the self parameter.",
                    "An instance method is a function defined inside a class that takes self as its first parameter. When called on an instance, Python automatically passes the instance as self, allowing the method to read or modify instance state.",
                    "An instance method is a normal function inside a class that uses 'self' to refer to the specific object it's called on. It's how objects do things with their own data."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of an instance method",
                                    code: `class MyClass:\n    def instance_method(self, arg1, arg2=default):\n        # Access instance attributes\n        self.attribute = arg1\n        # Call other methods\n        other_result = self.other_method(arg2)\n        return result`,
                                    explanations: [
                                        "Defined inside a class without any special decorator.",
                                        "First parameter must be self (conventional name).",
                                        "When called on an instance (obj.method()), Python passes obj as self automatically.",
                                        "Can access and modify instance attributes via self.",
                                        "Can call other instance methods using self.method_name()."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Simple instance method with attributes",
                                codeExamples: [
                                    {
                                        description: "Define a Person class with a greet method",
                                        code: `# Example: Instance method that uses instance attributes\nclass Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def greet(self):\n        return f"Hello, my name is {self.name} and I am {self.age} years old."\n\n# Create instances\np1 = Person("Alice", 30)\np2 = Person("Bob", 25)\nprint(p1.greet())\nprint(p2.greet())`,
                                        explanations: [
                                            "__init__ sets instance attributes name and age.",
                                            "greet is an instance method that accesses self.name and self.age.",
                                            "When p1.greet() is called, self becomes p1.",
                                            "Each instance returns its own data."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Hello, my name is Alice and I am 30 years old.\nHello, my name is Bob and I am 25 years old.`,
                                    explanations: [
                                        "The first call uses p1's attributes.",
                                        "The second call uses p2's attributes."
                                    ]
                                },
                                explanations: [
                                    "Instance methods allow objects to behave differently based on their state.",
                                    "The self parameter binds the method to the instance."
                                ]
                            },
                            {
                                description: "Instance method calling another instance method",
                                codeExamples: [
                                    {
                                        description: "Rectangle with area and perimeter methods",
                                        code: `# Example: Method calling another method\nclass Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\n    def perimeter(self):\n        return 2 * (self.width + self.height)\n\n    def describe(self):\n        return f"Rectangle area={self.area()}, perimeter={self.perimeter()}"\n\nrect = Rectangle(5, 3)\nprint(rect.describe())`,
                                        explanations: [
                                            "area and perimeter are instance methods.",
                                            "describe calls self.area() and self.perimeter() to compute values.",
                                            "This shows method composition within an instance."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Rectangle area=15, perimeter=16`,
                                    explanations: [
                                        "Area 5*3=15, perimeter 2*(5+3)=16."
                                    ]
                                },
                                explanations: [
                                    "Instance methods can call other instance methods using self.",
                                    "This promotes code reuse and modularity."
                                ]
                            },
                            {
                                description: "Modifying instance attributes through a method",
                                codeExamples: [
                                    {
                                        description: "Bank account deposit and withdraw",
                                        code: `# Example: Mutating instance state\nclass BankAccount:\n    def __init__(self, balance=0):\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount > 0:\n            self.balance += amount\n            return True\n        return False\n\n    def withdraw(self, amount):\n        if 0 < amount <= self.balance:\n            self.balance -= amount\n            return True\n        return False\n\nacc = BankAccount(100)\nacc.deposit(50)\nprint(acc.balance)  # 150\nacc.withdraw(30)\nprint(acc.balance)  # 120`,
                                        explanations: [
                                            "Methods modify self.balance based on conditions.",
                                            "This demonstrates encapsulation: balance is only changed through methods."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `150\n120`,
                                    explanations: [
                                        "After deposit, balance 150.",
                                        "After withdraw, balance 120."
                                    ]
                                },
                                explanations: [
                                    "Instance methods often validate and modify state.",
                                    "They control how attributes are changed."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "User authentication: user.login() checks self.password.",
                            "Shopping cart: cart.add_item(item) updates self.items.",
                            "File handling: file.read() returns content of self.path.",
                            "Game characters: character.attack(target) uses self.strength.",
                            "Database models: record.save() uses self.fields to insert/update."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting self parameter",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyClass:\n    def method(arg):  # missing self\n        return arg\n\nobj = MyClass()\nobj.method(10)  # TypeError: method() takes 1 positional argument but 2 were given`,
                                        explanations: [
                                            "Python automatically passes the instance as first argument, so method receives instance and 10, but signature only expects one argument.",
                                            "This results in TypeError."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyClass:\n    def method(self, arg):\n        return arg\n\nobj = MyClass()\nprint(obj.method(10))  # 10`,
                                        explanations: [
                                            "self is included as first parameter."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always include self as first parameter in instance methods.",
                                    "The error message often indicates mismatch in argument count."
                                ]
                            },
                            {
                                description: "Calling instance method on class without instance",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyClass:\n    def greet(self):\n        return "Hello"\n\nMyClass.greet()  # TypeError: greet() missing 1 required positional argument: 'self'`,
                                        explanations: [
                                            "When accessed via class, the method is unbound and expects an instance as first argument.",
                                            "Calling without instance raises error."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `obj = MyClass()\nprint(obj.greet())  # Hello\n# or pass instance explicitly (rare)\nprint(MyClass.greet(obj))  # Hello`,
                                        explanations: [
                                            "Call on an instance, or pass an instance explicitly when using the class."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Instance methods need an instance to bind to.",
                                    "Use instance.method() for normal usage."
                                ]
                            },
                            {
                                description: "Using self unnecessarily when method doesn't need instance",
                                codeExamples: [
                                    {
                                        description: "Incorrect (method could be static)",
                                        code: `class MathUtils:\n    def square(self, x):\n        return x * x\n\n# Requires an instance to call\nobj = MathUtils()\nprint(obj.square(5))  # works but not ideal`,
                                        explanations: [
                                            "The method does not use self, but still requires an instance.",
                                            "This is considered bad design; should be static method."
                                        ]
                                    },
                                    {
                                        description: "Correct (using static method)",
                                        code: `class MathUtils:\n    @staticmethod\n    def square(x):\n        return x * x\n\nprint(MathUtils.square(5))  # 25, no instance needed`,
                                        explanations: [
                                            "Static method avoids unnecessary self."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "If method doesn't use self, consider making it static.",
                                    "This improves clarity and avoids requiring an instance."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Instance Methods - https://docs.python.org/3/tutorial/classes.html#instance-objects",
                            "Python Official Documentation - Method Objects - https://docs.python.org/3/tutorial/classes.html#method-objects",
                            "PEP 8 - Function and Method Arguments - https://peps.python.org/pep-0008/#function-and-method-arguments"
                        ]
                    }
                ]
            },
            {
                title: "Class Methods",
                definitions: [
                    "Class methods are methods that are bound to the class rather than its instances. They receive the class as the first argument (conventionally named cls) and can access or modify class state.",
                    "A class method is defined using the @classmethod decorator. The first parameter is cls, which refers to the class itself. When called on an instance or the class, cls is automatically passed. Class methods are often used as alternative constructors or to modify class-level variables.",
                    "A class method works with the class itself, not a specific object. It can see and change things that are shared across all objects of that class."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of a class method",
                                    code: `class MyClass:\n    @classmethod\n    def class_method(cls, arg1, arg2=default):\n        # Access class attributes\n        cls.class_attribute = arg1\n        # Create instances or call other class methods\n        result = cls.other_class_method(arg2)\n        return result`,
                                    explanations: [
                                        "The @classmethod decorator must be placed above the method definition.",
                                        "First parameter is cls (conventional name).",
                                        "Can access class variables via cls.attribute.",
                                        "Can call other class methods with cls.method().",
                                        "When called on instance or class, cls is automatically the class of the instance or the class itself."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Class method as alternative constructor",
                                codeExamples: [
                                    {
                                        description: "Date from string",
                                        code: `# Example: Alternative constructor using class method\nclass Date:\n    def __init__(self, year, month, day):\n        self.year = year\n        self.month = month\n        self.day = day\n\n    @classmethod\n    def from_string(cls, date_str):\n        year, month, day = map(int, date_str.split('-'))\n        return cls(year, month, day)\n\n    def __repr__(self):\n        return f"Date({self.year}, {self.month}, {self.day})"\n\nd1 = Date(2023, 10, 5)\nd2 = Date.from_string("2023-10-06")\nprint(d1)\nprint(d2)`,
                                        explanations: [
                                            "from_string is a class method that parses a string and creates a Date object.",
                                            "It uses cls to call the constructor, allowing subclasses to return instances of the subclass.",
                                            "This is a common factory pattern."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Date(2023, 10, 5)\nDate(2023, 10, 6)`,
                                    explanations: [
                                        "d1 created normally, d2 via class method."
                                    ]
                                },
                                explanations: [
                                    "Class methods are ideal for alternative constructors.",
                                    "They promote code reuse and subclass compatibility."
                                ]
                            },
                            {
                                description: "Modifying class variable",
                                codeExamples: [
                                    {
                                        description: "Employee count",
                                        code: `# Example: Tracking number of employees\nclass Employee:\n    count = 0  # class variable\n\n    def __init__(self, name):\n        self.name = name\n        Employee.count += 1\n\n    @classmethod\n    def get_count(cls):\n        return cls.count\n\n    @classmethod\n    def reset_count(cls):\n        cls.count = 0\n\nemp1 = Employee("Alice")\nemp2 = Employee("Bob")\nprint(Employee.get_count())  # 2\nEmployee.reset_count()\nprint(Employee.get_count())  # 0`,
                                        explanations: [
                                            "count is a class variable shared by all instances.",
                                            "get_count is a class method that returns cls.count.",
                                            "reset_count sets count to 0.",
                                            "Both methods operate on class state."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `2\n0`,
                                    explanations: [
                                        "Two employees created, count is 2.",
                                        "After reset, count is 0."
                                    ]
                                },
                                explanations: [
                                    "Class methods are used to manage class-level data.",
                                    "They provide a clean interface for class state."
                                ]
                            },
                            {
                                description: "Polymorphic class method with inheritance",
                                codeExamples: [
                                    {
                                        description: "Factory for different shapes",
                                        code: `# Example: Polymorphic class method\nclass Shape:\n    @classmethod\n    def create(cls, description):\n        raise NotImplementedError\n\nclass Circle(Shape):\n    def __init__(self, radius):\n        self.radius = radius\n\n    @classmethod\n    def create(cls, description):\n        # description like "circle:5"\n        _, r = description.split(':')\n        return cls(float(r))\n\nclass Square(Shape):\n    def __init__(self, side):\n        self.side = side\n\n    @classmethod\n    def create(cls, description):\n        _, s = description.split(':')\n        return cls(float(s))\n\n# Using polymorphism\nshape_cls = Circle\ncircle = shape_cls.create("circle:3")\nprint(circle.radius)  # 3.0\n\nshape_cls = Square\nsquare = shape_cls.create("square:4")\nprint(square.side)    # 4.0`,
                                        explanations: [
                                            "Each subclass defines its own create class method.",
                                            "Calling create on a subclass uses cls = that subclass, so it creates the correct object.",
                                            "This shows polymorphism at the class level."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `3.0\n4.0`,
                                    explanations: [
                                        "Circle.create returns Circle instance with radius 3.0.",
                                        "Square.create returns Square instance with side 4.0."
                                    ]
                                },
                                explanations: [
                                    "Class methods respect inheritance and can be overridden.",
                                    "cls is the class on which the method was called, enabling factory patterns."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Alternative constructors: from_json, from_csv, from_timestamp.",
                            "Managing class-level configuration or settings.",
                            "Implementing singleton patterns where class method returns the single instance.",
                            "Polymorphic factories in plugin systems.",
                            "Counting instances or tracking class-level statistics."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting @classmethod decorator",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyClass:\n    def class_method(cls):  # no decorator, expects instance as first arg\n        return cls\n\nMyClass.class_method()  # TypeError: class_method() missing 1 required positional argument: 'cls'`,
                                        explanations: [
                                            "Without @classmethod, Python treats it as an instance method, so the first parameter is expected to be an instance (self), not cls.",
                                            "Calling on class results in missing argument."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyClass:\n    @classmethod\n    def class_method(cls):\n        return cls\n\nprint(MyClass.class_method())  # <class '__main__.MyClass'>`,
                                        explanations: [
                                            "Decorator makes it a class method."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always use @classmethod for class methods."
                                ]
                            },
                            {
                                description: "Accessing instance attributes in class method",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyClass:\n    def __init__(self, value):\n        self.value = value\n\n    @classmethod\n    def get_value(cls):\n        return cls.value  # no class attribute 'value'\n\nobj = MyClass(10)\nobj.get_value()  # AttributeError: type object 'MyClass' has no attribute 'value'`,
                                        explanations: [
                                            "Class methods cannot access instance attributes because they don't have self.",
                                            "Attempting cls.value looks for a class variable, not instance attribute."
                                        ]
                                    },
                                    {
                                        description: "Correct (use instance method for instance attributes)",
                                        code: `class MyClass:\n    def __init__(self, value):\n        self.value = value\n\n    def get_value(self):\n        return self.value\n\nobj = MyClass(10)\nprint(obj.get_value())  # 10`,
                                        explanations: [
                                            "Use instance method when instance data is needed."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Class methods should not rely on instance state."
                                ]
                            },
                            {
                                description: "Using self instead of cls in class method",
                                codeExamples: [
                                    {
                                        description: "Incorrect (though syntactically allowed, naming misleading)",
                                        code: `class MyClass:\n    @classmethod\n    def method(self):  # first param is actually cls but named self\n        return self\n\nprint(MyClass.method())  # works but self is actually the class`,
                                        explanations: [
                                            "Python passes the class as first argument regardless of name.",
                                            "Using self in a class method is confusing; convention is cls."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyClass:\n    @classmethod\n    def method(cls):\n        return cls\n\nprint(MyClass.method())  # class`,
                                        explanations: [
                                            "Use cls for clarity."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Follow convention: cls for class methods, self for instance methods."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - classmethod - https://docs.python.org/3/library/functions.html#classmethod",
                            "Python Official Documentation - Descriptors - https://docs.python.org/3/howto/descriptor.html#class-methods",
                            "PEP 8 - Function and Method Arguments - https://peps.python.org/pep-0008/#function-and-method-arguments"
                        ]
                    }
                ]
            },
            {
                title: "Static Methods",
                definitions: [
                    "Static methods are methods that do not receive an implicit first argument (neither self nor cls). They behave like plain functions but are defined inside a class for logical grouping.",
                    "A static method is defined using the @staticmethod decorator. It does not have access to instance or class state through special parameters. It can be called on the class or an instance without any automatic argument binding.",
                    "A static method is just a regular function that lives inside a class. It doesn't automatically get the object or the class; it's simply organized within the class because it's related."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax of a static method",
                                    code: `class MyClass:\n    @staticmethod\n    def static_method(arg1, arg2=default):\n        # No self or cls\n        result = arg1 + arg2\n        return result`,
                                    explanations: [
                                        "The @staticmethod decorator is applied above the method.",
                                        "No special first parameter (no self, no cls).",
                                        "Can be called on class (MyClass.static_method(...)) or instance (obj.static_method(...)).",
                                        "Cannot access instance or class attributes unless via class name or instance passed explicitly."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Utility function inside a class",
                                codeExamples: [
                                    {
                                        description: "Math utility class",
                                        code: `# Example: Static method for utility\nclass MathUtils:\n    @staticmethod\n    def add(a, b):\n        return a + b\n\n    @staticmethod\n    def multiply(a, b):\n        return a * b\n\nprint(MathUtils.add(2, 3))      # 5\nprint(MathUtils.multiply(2, 3)) # 6\n\n# Can also be called on instance, but no need\nobj = MathUtils()\nprint(obj.add(4, 5))  # 9`,
                                        explanations: [
                                            "Static methods don't use self or cls.",
                                            "They are called on the class directly.",
                                            "Instance call works but adds no value."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `5\n6\n9`,
                                    explanations: [
                                        "Results of add and multiply."
                                    ]
                                },
                                explanations: [
                                    "This is a common pattern for grouping related utility functions."
                                ]
                            },
                            {
                                description: "Static method used for validation",
                                codeExamples: [
                                    {
                                        description: "Email validation",
                                        code: `# Example: Static method for validation\nclass User:\n    def __init__(self, email):\n        if not User.is_valid_email(email):\n            raise ValueError("Invalid email")\n        self.email = email\n\n    @staticmethod\n    def is_valid_email(email):\n        return "@" in email and "." in email\n\ntry:\n    user = User("alice@example.com")\n    print(user.email)  # valid\n    invalid = User("invalid")\nexcept ValueError as e:\n    print(e)`,
                                        explanations: [
                                            "is_valid_email is a static method that checks the email string.",
                                            "It does not need instance or class state, so static is appropriate.",
                                            "It's called in __init__ for validation."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `alice@example.com\nInvalid email`,
                                    explanations: [
                                        "First user created successfully, second raises ValueError."
                                    ]
                                },
                                explanations: [
                                    "Static methods can be used for validation or transformation logic."
                                ]
                            },
                            {
                                description: "Static method as alternative to module function",
                                codeExamples: [
                                    {
                                        description: "String operations for a class",
                                        code: `# Example: Static method for string formatting\nclass StringHelper:\n    @staticmethod\n    def to_title_case(s):\n        return s.title()\n\n    @staticmethod\n    def reverse(s):\n        return s[::-1]\n\nprint(StringHelper.to_title_case("hello world"))  # Hello World\nprint(StringHelper.reverse("python"))            # nohtyp`,
                                        explanations: [
                                            "These methods do not depend on any class or instance state.",
                                            "They could be module-level functions, but grouping them in a class shows relation."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Hello World\nnohtyp`,
                                    explanations: [
                                        "Title case and reverse results."
                                    ]
                                },
                                explanations: [
                                    "Static methods can be used for namespacing related functions."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Validating input formats (email, phone, URL).",
                            "Parsing strings without needing instance data.",
                            "Mathematical operations that are class-independent but grouped with class.",
                            "Helper functions for unit conversions.",
                            "Creating utility classes with static methods only (like Java's utility classes)."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting @staticmethod decorator",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyClass:\n    def helper(a, b):  # no decorator, so expects self\n        return a + b\n\nprint(MyClass.helper(2, 3))  # TypeError: helper() missing 1 required positional argument: 'b'`,
                                        explanations: [
                                            "Without @staticmethod, Python treats it as instance method, so first param is self, and when called on class, it expects self and a, b (total 3 args), but only 2 given.",
                                            "Error message may be confusing."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyClass:\n    @staticmethod\n    def helper(a, b):\n        return a + b\n\nprint(MyClass.helper(2, 3))  # 5`,
                                        explanations: [
                                            "Decorator makes it static."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always use @staticmethod for methods that don't take self or cls."
                                ]
                            },
                            {
                                description: "Trying to access instance or class data from static method",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyClass:\n    class_var = 10\n\n    @staticmethod\n    def get_class_var():\n        return class_var  # NameError: name 'class_var' is not defined\n\nprint(MyClass.get_class_var())`,
                                        explanations: [
                                            "Static methods have no access to class or instance variables unless they refer to the class explicitly.",
                                            "Unqualified class_var is not in local or global scope, so NameError."
                                        ]
                                    },
                                    {
                                        description: "Correct (using class name)",
                                        code: `class MyClass:\n    class_var = 10\n\n    @staticmethod\n    def get_class_var():\n        return MyClass.class_var\n\nprint(MyClass.get_class_var())  # 10`,
                                        explanations: [
                                            "Explicitly refer to the class name to access class variable."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Static methods can access class variables by using the class name, but they don't receive cls automatically."
                                ]
                            },
                            {
                                description: "Using static method where instance method is needed",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class Account:\n    def __init__(self, balance):\n        self.balance = balance\n\n    @staticmethod\n    def get_balance():\n        return self.balance  # NameError: name 'self' is not defined\n\nacc = Account(100)\nprint(acc.get_balance())`,
                                        explanations: [
                                            "Static methods don't receive self, so referencing self causes NameError.",
                                            "If you need instance data, use instance method."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class Account:\n    def __init__(self, balance):\n        self.balance = balance\n\n    def get_balance(self):\n        return self.balance\n\nacc = Account(100)\nprint(acc.get_balance())  # 100`,
                                        explanations: [
                                            "Use instance method with self."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Choose method type based on whether instance or class data is needed."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - staticmethod - https://docs.python.org/3/library/functions.html#staticmethod",
                            "Python Official Documentation - Descriptors - https://docs.python.org/3/howto/descriptor.html#static-methods",
                            "PEP 8 - Function and Method Arguments - https://peps.python.org/pep-0008/#function-and-method-arguments"
                        ]
                    }
                ]
            },
            {
                title: "Property Methods",
                definitions: [
                    "Property methods provide a way to define managed attributes in Python. They allow getter, setter, and deleter methods to be defined but accessed like simple attributes, enabling validation and computed values.",
                    "A property is created using the @property decorator on a getter method. Setter and deleter methods are defined with @<property_name>.setter and @<property_name>.deleter. This implements the descriptor protocol, intercepting attribute access.",
                    "Property methods let you control what happens when someone reads, writes, or deletes an attribute, but from outside it looks like a normal attribute. You can add validation or compute values on the fly."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for property methods",
                                    code: `class MyClass:\n    def __init__(self, value):\n        self._value = value\n\n    @property\n    def value(self):\n        # Getter\n        return self._value\n\n    @value.setter\n    def value(self, new_value):\n        # Setter with validation\n        if not isinstance(new_value, int):\n            raise TypeError("Value must be integer")\n        self._value = new_value\n\n    @value.deleter\n    def value(self):\n        # Deleter\n        del self._value`,
                                    explanations: [
                                        "The getter method is decorated with @property; its name becomes the attribute name.",
                                        "The setter is defined with @<name>.setter; must have same name.",
                                        "The deleter is defined with @<name>.deleter.",
                                        "The underlying storage often uses a private attribute (e.g., _value).",
                                        "Access obj.value triggers getter; obj.value = x triggers setter; del obj.value triggers deleter."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Basic property with validation",
                                codeExamples: [
                                    {
                                        description: "Temperature with Celsius/Fahrenheit",
                                        code: `# Example: Temperature class with property\nclass Temperature:\n    def __init__(self, celsius):\n        self.celsius = celsius  # uses setter\n\n    @property\n    def celsius(self):\n        return self._celsius\n\n    @celsius.setter\n    def celsius(self, value):\n        if value < -273.15:\n            raise ValueError("Temperature below absolute zero")\n        self._celsius = value\n\n    @property\n    def fahrenheit(self):\n        return self._celsius * 9/5 + 32\n\ntemp = Temperature(25)\nprint(temp.celsius)    # 25\nprint(temp.fahrenheit) # 77.0\ntemp.celsius = 30\nprint(temp.fahrenheit) # 86.0\ntry:\n    temp.celsius = -500\nexcept ValueError as e:\n    print(e)`,
                                        explanations: [
                                            "celsius property has getter and setter; setter validates against absolute zero.",
                                            "fahrenheit is a read-only property computed from _celsius.",
                                            "Setting celsius triggers validation; invalid value raises.",
                                            "Output shows conversions and error."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `25\n77.0\n86.0\nTemperature below absolute zero`,
                                    explanations: [
                                        "Initial 25C -> 77F.",
                                        "Changed to 30C -> 86F.",
                                        "Attempt to set -500 raises ValueError."
                                    ]
                                },
                                explanations: [
                                    "Properties provide clean attribute-like access with validation.",
                                    "Computed properties (fahrenheit) are derived on the fly."
                                ]
                            },
                            {
                                description: "Read-only property",
                                codeExamples: [
                                    {
                                        description: "Circle with read-only area",
                                        code: `# Example: Read-only property\nclass Circle:\n    def __init__(self, radius):\n        self.radius = radius\n\n    @property\n    def area(self):\n        return 3.14159 * self.radius ** 2\n\nc = Circle(5)\nprint(c.area)  # 78.53975\n# c.area = 100 would raise AttributeError: can't set attribute`,
                                        explanations: [
                                            "area is a property with only getter, so read-only.",
                                            "Attempt to set area raises AttributeError."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `78.53975`,
                                    explanations: [
                                        "Area computed."
                                    ]
                                },
                                explanations: [
                                    "Read-only properties are useful for computed values that should not be set directly."
                                ]
                            },
                            {
                                description: "Deleter property",
                                codeExamples: [
                                    {
                                        description: "Employee with salary property",
                                        code: `# Example: Property with deleter\nclass Employee:\n    def __init__(self, salary):\n        self._salary = salary\n\n    @property\n    def salary(self):\n        return self._salary\n\n    @salary.setter\n    def salary(self, value):\n        if value < 0:\n            raise ValueError("Salary cannot be negative")\n        self._salary = value\n\n    @salary.deleter\n    def salary(self):\n        print("Deleting salary")\n        del self._salary\n\nemp = Employee(50000)\nprint(emp.salary)  # 50000\nemp.salary = 60000\nprint(emp.salary)  # 60000\ndel emp.salary\n# Access after delete raises AttributeError\n# print(emp.salary)  # AttributeError`,
                                        explanations: [
                                            "Getter, setter, and deleter all defined.",
                                            "Deleter prints message and deletes underlying attribute.",
                                            "After deletion, accessing salary raises AttributeError because _salary is gone."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `50000\n60000\nDeleting salary`,
                                    explanations: [
                                        "Initial salary, updated salary, then deletion message."
                                    ]
                                },
                                explanations: [
                                    "Properties can also manage deletion of attributes."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Validating input (e.g., email format, age range).",
                            "Encapsulating complex calculations (e.g., full_name from first and last).",
                            "Providing backward compatibility when internal storage changes.",
                            "Logging attribute access for debugging or auditing.",
                            "Implementing lazy loading of expensive resources."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Infinite recursion in setter/getter",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyClass:\n    def __init__(self, value):\n        self.value = value  # calls setter\n\n    @property\n    def value(self):\n        return self.value  # calls getter again -> recursion\n\n    @value.setter\n    def value(self, new_value):\n        self.value = new_value  # calls setter again -> recursion\n\nobj = MyClass(10)  # RecursionError`,
                                        explanations: [
                                            "In getter, self.value calls the getter recursively.",
                                            "In setter, self.value = new_value calls the setter recursively.",
                                            "Should use a private attribute like self._value."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyClass:\n    def __init__(self, value):\n        self._value = value  # use private attribute\n\n    @property\n    def value(self):\n        return self._value\n\n    @value.setter\n    def value(self, new_value):\n        self._value = new_value\n\nobj = MyClass(10)\nprint(obj.value)  # 10`,
                                        explanations: [
                                            "Use self._value to store data, avoiding recursion."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always use a different name (usually with underscore) for the underlying attribute to prevent recursion."
                                ]
                            },
                            {
                                description: "Setter decorator misnamed",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyClass:\n    @property\n    def x(self):\n        return self._x\n\n    @x.setter  # correct\n    def y(self, value):  # name mismatch\n        self._x = value\n\nobj = MyClass()\nobj.x = 5  # AttributeError: can't set attribute`,
                                        explanations: [
                                            "The setter method must have the same name as the property.",
                                            "Here property is x, setter method named y, so no setter is registered for x."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyClass:\n    @property\n    def x(self):\n        return self._x\n\n    @x.setter\n    def x(self, value):\n        self._x = value\n\nobj = MyClass()\nobj.x = 5\nprint(obj.x)  # 5`,
                                        explanations: [
                                            "Setter name matches property name."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Ensure setter and deleter method names match the property name."
                                ]
                            },
                            {
                                description: "Using property without getter",
                                codeExamples: [
                                    {
                                        description: "Incorrect (setter without getter)",
                                        code: `class MyClass:\n    def __init__(self):\n        self._x = 0\n\n    @x.setter  # x is not defined as property yet\n    def x(self, value):\n        self._x = value\n\nobj = MyClass()  # NameError: name 'x' is not defined`,
                                        explanations: [
                                            "You must define the property with @property before using @x.setter.",
                                            "The name x must exist as a property."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyClass:\n    def __init__(self):\n        self._x = 0\n\n    @property\n    def x(self):\n        return self._x\n\n    @x.setter\n    def x(self, value):\n        self._x = value\n\nobj = MyClass()\nobj.x = 5\nprint(obj.x)  # 5`,
                                        explanations: [
                                            "Define getter first."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always define @property before setter/deleter."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - property - https://docs.python.org/3/library/functions.html#property",
                            "Python Official Documentation - Descriptors - https://docs.python.org/3/howto/descriptor.html#properties",
                            "PEP 8 - Design Recommendations - https://peps.python.org/pep-0008/#design-recommendations"
                        ]
                    }
                ]
            },
            {
                title: "Abstract Methods",
                definitions: [
                    "Abstract methods are methods declared in an abstract base class (ABC) but contain no implementation. They serve as a contract that subclasses must implement.",
                    "An abstract method is defined using the @abstractmethod decorator from the abc module, often combined with @classmethod, @staticmethod, or @property as needed. A class containing abstract methods cannot be instantiated; concrete subclasses must override all abstract methods.",
                    "Abstract methods are like placeholders that say 'subclasses must provide this method'. They define what methods should exist, but leave the how to the subclasses."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for abstract method",
                                    code: `from abc import ABC, abstractmethod\n\nclass AbstractClass(ABC):\n    @abstractmethod\n    def method_name(self, args):\n        # No implementation (usually just pass or docstring)\n        pass\n\n    @classmethod\n    @abstractmethod\n    def class_method(cls):\n        pass\n\n    @staticmethod\n    @abstractmethod\n    def static_method():\n        pass\n\n    @property\n    @abstractmethod\n    def prop(self):\n        pass`,
                                    explanations: [
                                        "The class must inherit from ABC (or have metaclass=ABCMeta).",
                                        "The @abstractmethod decorator marks a method as abstract.",
                                        "The method body is usually just pass or a docstring; it will not be executed because abstract methods must be overridden.",
                                        "Multiple decorators can be combined; order matters: @classmethod, @staticmethod, @property should be applied after @abstractmethod (i.e., @classmethod @abstractmethod or @abstractmethod @classmethod? According to docs, abstractmethod should be the innermost decorator).",
                                        "An abstract class cannot be instantiated directly."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Abstract base class with abstract method",
                                codeExamples: [
                                    {
                                        description: "Animal with abstract speak",
                                        code: `from abc import ABC, abstractmethod\n\nclass Animal(ABC):\n    @abstractmethod\n    def speak(self):\n        pass\n\nclass Dog(Animal):\n    def speak(self):\n        return "Woof"\n\nclass Cat(Animal):\n    def speak(self):\n        return "Meow"\n\n# animal = Animal()  # TypeError: Can't instantiate abstract class Animal\ndog = Dog()\nprint(dog.speak())  # Woof\ncat = Cat()\nprint(cat.speak())  # Meow`,
                                        explanations: [
                                            "Animal is abstract because it has an abstract method speak.",
                                            "Dog and Cat override speak, making them concrete.",
                                            "Attempting to instantiate Animal raises TypeError."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Woof\nMeow`,
                                    explanations: [
                                        "Each subclass provides its own implementation."
                                    ]
                                },
                                explanations: [
                                    "Abstract methods define an interface for subclasses.",
                                    "This is a classic use case for polymorphism."
                                ]
                            },
                            {
                                description: "Abstract class method and static method",
                                codeExamples: [
                                    {
                                        description: "Shape with abstract classmethod",
                                        code: `from abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @classmethod\n    @abstractmethod\n    def from_dict(cls, data):\n        pass\n\n    @staticmethod\n    @abstractmethod\n    def description():\n        pass\n\nclass Circle(Shape):\n    @classmethod\n    def from_dict(cls, data):\n        return cls(data['radius'])\n\n    @staticmethod\n    def description():\n        return "A circle"\n\n    def __init__(self, radius):\n        self.radius = radius\n\nc = Circle.from_dict({'radius': 5})\nprint(c.radius)  # 5\nprint(Circle.description())  # A circle`,
                                        explanations: [
                                            "Abstract classmethod and staticmethod are enforced.",
                                            "Subclasses implement them.",
                                            "Decorator order: @classmethod @abstractmethod and @staticmethod @abstractmethod (but docs suggest @abstractmethod should be innermost, so it should be @classmethod @abstractmethod actually means abstractmethod applied after classmethod? Let's follow docs: They show examples: class C(ABC): @classmethod @abstractmethod def my_abstract_classmethod(cls): ... That is correct because abstractmethod is applied after classmethod, making it innermost? We'll stick with that.",
                                            "Output shows usage."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `5\nA circle`,
                                    explanations: [
                                        "from_dict creates Circle, description returns string."
                                    ]
                                },
                                explanations: [
                                    "Abstract methods can be class or static methods, allowing different binding."
                                ]
                            },
                            {
                                description: "Abstract property",
                                codeExamples: [
                                    {
                                        description: "Vehicle with abstract property",
                                        code: `from abc import ABC, abstractmethod\n\nclass Vehicle(ABC):\n    @property\n    @abstractmethod\n    def speed(self):\n        pass\n\nclass Car(Vehicle):\n    def __init__(self, max_speed):\n        self._speed = max_speed\n\n    @property\n    def speed(self):\n        return self._speed\n\ncar = Car(120)\nprint(car.speed)  # 120`,
                                        explanations: [
                                            "Abstract property speed is defined with @property @abstractmethod.",
                                            "Car implements the getter.",
                                            "Output shows speed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `120`,
                                    explanations: [
                                        "Property accessed."
                                    ]
                                },
                                explanations: [
                                    "Abstract properties enforce getter (and optionally setter) implementation."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Defining interfaces for plug-ins or extensions.",
                            "Creating base classes for database models with required methods like save(), delete().",
                            "Implementing strategy patterns where each strategy must implement execute().",
                            "Enforcing that all UI components implement render().",
                            "Defining abstract data types in collections.abc."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Instantiating an abstract class",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `from abc import ABC, abstractmethod\nclass Abstract(ABC):\n    @abstractmethod\n    def method(self):\n        pass\n\nobj = Abstract()  # TypeError: Can't instantiate abstract class Abstract with abstract method method`,
                                        explanations: [
                                            "Abstract classes cannot be instantiated.",
                                            "The error lists the missing abstract methods."
                                        ]
                                    },
                                    {
                                        description: "Correct (subclass and implement)",
                                        code: `class Concrete(Abstract):\n    def method(self):\n        print("Implemented")\n\nobj = Concrete()\nobj.method()  # Implemented`,
                                        explanations: [
                                            "Subclass implements abstract method, becomes concrete."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always implement all abstract methods in concrete subclasses."
                                ]
                            },
                            {
                                description: "Forgetting to inherit from ABC",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `from abc import abstractmethod\nclass MyClass:\n    @abstractmethod\n    def method(self):\n        pass\n\nobj = MyClass()  # No error, but abstract method not enforced`,
                                        explanations: [
                                            "Without inheriting from ABC, @abstractmethod has no effect (unless metaclass set).",
                                            "The class can be instantiated, defeating the purpose."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `from abc import ABC, abstractmethod\nclass MyClass(ABC):\n    @abstractmethod\n    def method(self):\n        pass\n\n# MyClass is abstract now`,
                                        explanations: [
                                            "Inherit from ABC."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always subclass ABC or set ABCMeta as metaclass."
                                ]
                            },
                            {
                                description: "Incorrect decorator order for abstract classmethod/staticmethod",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `from abc import ABC, abstractmethod\nclass MyClass(ABC):\n    @abstractmethod\n    @classmethod  # wrong order\n    def my_method(cls):\n        pass\n\n# This may not work as expected; abstractmethod might not see classmethod correctly.`,
                                        explanations: [
                                            "The recommended order is @classmethod @abstractmethod.",
                                            "If abstractmethod is outermost, it may treat the underlying function differently."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyClass(ABC):\n    @classmethod\n    @abstractmethod\n    def my_method(cls):\n        pass`,
                                        explanations: [
                                            "Correct order: classmethod applied first, then abstractmethod."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Follow the documented decorator order: @classmethod @abstractmethod, @staticmethod @abstractmethod, @property @abstractmethod."
                                ]
                            },
                            {
                                description: "Not implementing all abstract methods in subclass",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `from abc import ABC, abstractmethod\nclass Base(ABC):\n    @abstractmethod\n    def method1(self):\n        pass\n    @abstractmethod\n    def method2(self):\n        pass\n\nclass Sub(Base):\n    def method1(self):\n        print("method1")\n\n# Sub is still abstract; cannot instantiate\nobj = Sub()  # TypeError`,
                                        explanations: [
                                            "Sub does not implement method2, so it remains abstract.",
                                            "Instantiating raises TypeError."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class Sub(Base):\n    def method1(self):\n        print("method1")\n    def method2(self):\n        print("method2")\n\nobj = Sub()\nobj.method1()  # method1`,
                                        explanations: [
                                            "All abstract methods implemented."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Ensure all abstract methods are overridden."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - abc module - https://docs.python.org/3/library/abc.html",
                            "Python Official Documentation - Abstract Base Classes - https://docs.python.org/3/library/abc.html#abc.ABC",
                            "Python Official Documentation - abstractmethod - https://docs.python.org/3/library/abc.html#abc.abstractmethod",
                            "PEP 3119 - Introducing Abstract Base Classes - https://peps.python.org/pep-3119/"
                        ]
                    }
                ]
            }
        ]
    }
]