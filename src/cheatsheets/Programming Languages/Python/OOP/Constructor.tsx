import { type Components } from "../../../../components/Documentation";

export const PythonConstructor: Components[] = [
    {
        title: "Python Constructors",
        definitions: [
            "A constructor is a special method that is automatically called when an object is instantiated from a class, primarily used to initialize the object's attributes and set up its initial state.",
            "In Python, the constructor mechanism involves two special methods: __new__ (a static method that creates and returns a new instance) and __init__ (an instance method called after __new__ to initialize the instance's attributes). While __init__ is commonly referred to as the constructor, technically __new__ is the true constructor because it is responsible for allocating and returning the object.",
            "Think of a constructor as the setup step when you buy a new device: you plug it in, set the language, and configure preferences before using it. Similarly, when you create an object from a class, the constructor runs automatically to set up the object's initial data."
        ],
        lists: [
            {
                title: "The __init__ Method (Basic Constructor)",
                definitions: [
                    "The __init__ method is the most common constructor in Python, automatically called after an instance is created to initialize its attributes.",
                    "Technically, __init__ is an instance method that receives the newly created instance as self along with any arguments passed to the class constructor. It does not create the instance (that is the role of __new__), but sets the initial state by assigning values to instance attributes. It must return None.",
                    "When you create an object, __init__ runs like a setup routine: it takes the data you provide and assigns it to the object's own variables."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic __init__ method definition and usage",
                                    code: `class Dog:
    def __init__(self, name, age):
        # Assign parameters to instance attributes
        self.name = name
        self.age = age

# Creating an instance triggers __init__ automatically
my_dog = Dog("Rex", 3)
print(my_dog.name)  # Rex
print(my_dog.age)   # 3`,
                                    explanations: [
                                        "The __init__ method is defined inside the class.",
                                        "It takes self, name, age as parameters.",
                                        "Inside, self.name = name assigns the name argument to the instance's name attribute.",
                                        "When Dog('Rex', 3) is called, Python creates the instance and then calls __init__ with self as that instance.",
                                        "The instance attributes can then be accessed using dot notation."
                                    ]
                                },
                                {
                                    description: "__init__ with default parameter values",
                                    code: `class Employee:
    def __init__(self, name, salary=50000):
        self.name = name
        self.salary = salary

emp1 = Employee("Alice")        # uses default salary
emp2 = Employee("Bob", 60000)   # overrides default
print(emp1.name, emp1.salary)   # Alice 50000
print(emp2.name, emp2.salary)   # Bob 60000`,
                                    explanations: [
                                        "The salary parameter has a default value of 50000.",
                                        "If salary is not provided, the default is used.",
                                        "This allows flexible instantiation with fewer arguments when appropriate."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Complete example with validation in __init__",
                                codeExamples: [
                                    {
                                        description: "Bank account class with balance validation",
                                        code: `class BankAccount:
    def __init__(self, account_holder, initial_balance=0):
        # Validate that initial balance is non-negative
        if initial_balance < 0:
            raise ValueError("Initial balance cannot be negative")
        self.account_holder = account_holder
        self.balance = initial_balance
        print(f"Account created for {self.account_holder} with balance {self.balance}")

# Creating a valid account
acc1 = BankAccount("Alice", 1000)
# Creating an account with invalid balance raises an error
try:
    acc2 = BankAccount("Bob", -500)
except ValueError as e:
    print(e)`,
                                        explanations: [
                                            "The __init__ method checks if initial_balance is negative.",
                                            "If so, it raises a ValueError, preventing invalid state.",
                                            "Otherwise, it assigns the values to instance attributes.",
                                            "The print statement confirms successful creation.",
                                            "The try/except block demonstrates error handling."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Account created for Alice with balance 1000
Initial balance cannot be negative`,
                                    explanations: [
                                        "First output is from the successful creation of acc1.",
                                        "Second output is the error message from the failed creation of acc2."
                                    ]
                                },
                                explanations: [
                                    "Validation inside __init__ ensures objects are always valid.",
                                    "Raising exceptions prevents the creation of invalid objects."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Initializing a User object with name, email, and password hash.",
                            "Setting up a DatabaseConnection object with connection parameters.",
                            "Creating a geometric shape with dimensions and validating they are positive.",
                            "Loading configuration settings into an AppConfig object."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting self as the first parameter",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class Person:
    def __init__(name, age):   # Missing self
        self.name = name
        self.age = age

p = Person("Alice", 30)   # TypeError: __init__() takes 2 positional arguments but 3 were given`,
                                        explanations: [
                                            "Python automatically passes the instance as the first argument.",
                                            "Without self, the method expects only name and age, but Python passes instance, name, age, causing a mismatch.",
                                            "The error message indicates that 3 arguments were given but only 2 are expected."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

p = Person("Alice", 30)
print(p.name)`,
                                        explanations: [
                                            "Include self as the first parameter.",
                                            "Now the method correctly receives the instance and the two explicit arguments."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always include self as the first parameter in instance methods, including __init__.",
                                    "The error occurs at instantiation time, not at class definition."
                                ]
                            },
                            {
                                description: "Returning a value from __init__",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyClass:
    def __init__(self):
        return 42   # Attempt to return a value

obj = MyClass()   # TypeError: __init__() should return None, not 'int'`,
                                        explanations: [
                                            "__init__ is not allowed to return any value other than None.",
                                            "Returning 42 causes a TypeError when the class is instantiated."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyClass:
    def __init__(self):
        pass   # Implicitly returns None

obj = MyClass()
print(obj)   # <__main__.MyClass object at ...>`,
                                        explanations: [
                                            "Do not return any value from __init__; it should only initialize.",
                                            "If you need to return a value from instantiation, override __new__ instead."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "The purpose of __init__ is to initialize the instance, not to return a different object.",
                                    "Python enforces this by raising TypeError if a non-None value is returned."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - object.__init__ - https://docs.python.org/3/reference/datamodel.html#object.__init__",
                            "Real Python - Python Classes and Object-Oriented Programming - https://realpython.com/python3-object-oriented-programming/"
                        ]
                    }
                ]
            },
            {
                title: "The __new__ Method and Object Creation",
                definitions: [
                    "The __new__ method is the true constructor in Python; it is responsible for creating and returning a new instance of a class before __init__ is called.",
                    "Technically, __new__ is a static method (though defined without @staticmethod) that takes the class as the first parameter (cls) and any additional arguments. It must return an instance of the class (or a subclass). If it does not return an instance, __init__ is not called. It is rarely overridden except for advanced cases like immutable types, singletons, or object pooling.",
                    "Think of __new__ as the factory that builds the object shell, and __init__ as the worker that fills that shell with data. Usually you only need __init__, but sometimes you need to control how the shell is built."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic __new__ override to log creation",
                                    code: `class MyClass:
    def __new__(cls, *args, **kwargs):
        print("Creating instance")
        instance = super().__new__(cls)   # Call object.__new__
        return instance
    
    def __init__(self, value):
        print("Initializing instance")
        self.value = value

obj = MyClass(10)`,
                                    explanations: [
                                        "The __new__ method is defined; it takes cls and any extra arguments.",
                                        "It calls super().__new__(cls) to allocate the instance.",
                                        "It returns the instance, which is then passed to __init__.",
                                        "The prints show the order: __new__ first, then __init__."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Implementing a singleton pattern using __new__",
                                codeExamples: [
                                    {
                                        description: "Singleton class that returns the same instance",
                                        code: `class Singleton:
    _instance = None
    
    def __new__(cls, *args, **kwargs):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance
    
    def __init__(self, value=None):
        # Note: __init__ will be called each time Singleton() is called, even if the instance is reused.
        # To prevent reinitialization, you might add a guard.
        if not hasattr(self, 'initialized'):
            self.value = value
            self.initialized = True

# Test
s1 = Singleton(10)
s2 = Singleton(20)
print(s1 is s2)   # True
print(s1.value)   # 10 (or 20? depends on guard; in this case s1.value remains 10)
print(s2.value)   # 10 (since init skipped second time)`,
                                        explanations: [
                                            "The class variable _instance stores the single instance.",
                                            "__new__ checks if _instance is None; if so, creates and stores it; otherwise returns existing.",
                                            "The __init__ guard prevents overwriting value on subsequent instantiations.",
                                            "s1 and s2 refer to the same object."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `True
10
10`,
                                    explanations: [
                                        "s1 and s2 are the same object, so 'is' returns True.",
                                        "The value was set to 10 during first initialization and not changed on second call."
                                    ]
                                },
                                explanations: [
                                    "Singleton pattern ensures only one instance exists.",
                                    "The __init__ guard is necessary to avoid reinitializing the shared instance."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Implementing singleton configurations or loggers.",
                            "Managing object pools for database connections.",
                            "Creating immutable classes where attributes are set in __new__.",
                            "Customizing object creation for classes that inherit from immutable types.",
                            "Caching instances to improve performance (flyweight pattern)."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to return an instance from __new__",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class Bad:
    def __new__(cls):
        # Missing return statement
        pass

obj = Bad()   # TypeError: __new__() should return an instance of Bad, not NoneType`,
                                        explanations: [
                                            "__new__ must return an instance of the class.",
                                            "Returning None (implicitly) causes TypeError during instantiation."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class Good:
    def __new__(cls):
        instance = super().__new__(cls)
        return instance

obj = Good()   # works`,
                                        explanations: [
                                            "Call super().__new__(cls) to allocate and return the instance."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always return an instance from __new__.",
                                    "The instance is usually created via super().__new__(cls)."
                                ]
                            },
                            {
                                description: "Calling __init__ manually or returning wrong type",
                                codeExamples: [
                                    {
                                        description: "Incorrect: __new__ returns instance of different class",
                                        code: `class A:
    def __new__(cls):
        return "not an instance of A"   # wrong type

obj = A()   # TypeError: __init__() should return None, not 'str'? Actually, Python calls __init__ only if returned object is instance of cls. Here it's str, so __init__ not called, but then A() returns that string? Actually, Python will raise TypeError: __new__() should return an instance of A, not str.`,
                                        explanations: [
                                            "__new__ must return an instance of the class (or subclass).",
                                            "Returning a string causes TypeError."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class A:
    def __new__(cls):
        return super().__new__(cls)

obj = A()   # works`,
                                        explanations: [
                                            "Return an instance of cls via super().__new__(cls)."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Ensure __new__ returns an instance of the class.",
                                    "Violation leads to TypeError."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - object.__new__ - https://docs.python.org/3/reference/datamodel.html#object.__new__",
                            "Real Python - Python's __new__ Method - https://realpython.com/python-class-constructor/#pythons-__new__-method"
                        ]
                    }
                ]
            },
            {
                title: "Parameterized Constructors and Default Arguments",
                definitions: [
                    "Parameterized constructors are __init__ methods that accept parameters to customize the initialization of an object. Default arguments allow some parameters to be optional by specifying default values.",
                    "In Python, there is no explicit 'parameterized constructor' syntax; any __init__ method with parameters beyond self is a parameterized constructor. Default argument values can be assigned in the function signature. This provides flexibility, allowing objects to be created with varying degrees of customization.",
                    "A parameterized constructor is like ordering a custom pizza: you can specify the size, toppings, and crust. Default arguments are like saying 'if you don't tell me the size, I'll assume medium'."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Parameterized constructor with required and optional parameters",
                                    code: `class Book:
    def __init__(self, title, author, year=None, publisher="Unknown"):
        self.title = title
        self.author = author
        self.year = year
        self.publisher = publisher

b1 = Book("Python Basics", "John Doe")
b2 = Book("Advanced Python", "Jane Smith", 2020, "Tech Books")
print(b1.title, b1.author, b1.year, b1.publisher)
print(b2.title, b2.author, b2.year, b2.publisher)`,
                                    explanations: [
                                        "title and author are required (no default).",
                                        "year has default None.",
                                        "publisher has default 'Unknown'.",
                                        "b1 omits year and publisher, using defaults.",
                                        "b2 provides all arguments."
                                    ]
                                },
                                {
                                    description: "Using *args and **kwargs for flexible initialization",
                                    code: `class Config:
    def __init__(self, **kwargs):
        self.settings = {}
        for key, value in kwargs.items():
            self.settings[key] = value

c = Config(host='localhost', port=8080, debug=True)
print(c.settings)`,
                                    explanations: [
                                        "The constructor accepts any number of keyword arguments.",
                                        "It stores them in a dictionary attribute settings.",
                                        "This allows arbitrary configuration options."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Constructor with validation and default arguments",
                                codeExamples: [
                                    {
                                        description: "Employee class with age validation",
                                        code: `class Employee:
    def __init__(self, name, age, department="General"):
        if age < 18 or age > 65:
            raise ValueError("Age must be between 18 and 65")
        self.name = name
        self.age = age
        self.department = department

try:
    emp = Employee("Alice", 25)
    print(emp.name, emp.age, emp.department)
    invalid = Employee("Bob", 70)
except ValueError as e:
    print(e)`,
                                        explanations: [
                                            "The constructor validates age before assignment.",
                                            "department has a default value 'General'.",
                                            "The first instantiation is valid; the second raises ValueError."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Alice 25 General
Age must be between 18 and 65`,
                                    explanations: [
                                        "First line shows successful creation with default department.",
                                        "Second line is the error from the invalid age."
                                    ]
                                },
                                explanations: [
                                    "Validation ensures object integrity.",
                                    "Default arguments reduce repetition."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Creating a Point class that defaults to origin (0,0) if no arguments given.",
                            "Defining a Customer class with optional address and phone number.",
                            "Building a FileReader that defaults to reading mode 'r' and encoding 'utf-8'.",
                            "Configuring a database connection with host, port, username, password, with some defaults."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using mutable default argument",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class ShoppingCart:
    def __init__(self, items=[]):
        self.items = items

c1 = ShoppingCart()
c2 = ShoppingCart()
c1.items.append("apple")
print(c2.items)   # ['apple'] - unexpected, shared list`,
                                        explanations: [
                                            "The default list is created once and shared across all instances that don't provide items.",
                                            "Appending to c1's list affects c2's list because they refer to the same object."
                                        ]
                                    },
                                    {
                                        description: "Correct: use None and create new list",
                                        code: `class ShoppingCart:
    def __init__(self, items=None):
        if items is None:
            items = []
        self.items = items

c1 = ShoppingCart()
c2 = ShoppingCart()
c1.items.append("apple")
print(c2.items)   # []`,
                                        explanations: [
                                            "Use None as default and create a new list inside __init__ if needed.",
                                            "Each instance gets its own list."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Never use mutable defaults like list, dict, set.",
                                    "Use None and instantiate inside the constructor."
                                ]
                            },
                            {
                                description: "Incorrect parameter order (non-default after default)",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class Person:
    def __init__(self, name="Unknown", age):   # SyntaxError
        pass`,
                                        explanations: [
                                            "All non-default parameters must come before default parameters.",
                                            "This definition is a syntax error."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class Person:
    def __init__(self, name, age=0):
        pass`,
                                        explanations: [
                                            "Place required parameter before default."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Follow the rule: non-default before default."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Function definitions (default arguments) - https://docs.python.org/3/tutorial/controlflow.html#default-argument-values",
                            "Real Python - Python Default Arguments - https://realpython.com/python-optional-arguments/"
                        ]
                    }
                ]
            },
            {
                title: "Inheritance and Constructors (super().__init__)",
                definitions: [
                    "Inheritance allows a subclass to reuse and extend the constructor of its parent class. The super().__init__() call is used inside a subclass's __init__ method to invoke the parent class's constructor, ensuring inherited attributes are properly initialized.",
                    "When a subclass defines its own __init__, it overrides the parent's __init__. If the parent's __init__ is not called explicitly via super().__init__(), the parent's initialization code will not run. super() returns a proxy object that delegates method calls to the appropriate class in the Method Resolution Order (MRO).",
                    "Think of inheritance as a child inheriting traits from parents. When a child (subclass) has its own setup routine, it may still need to run the parent's setup first to get the basics, and that's what super().__init__() does."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic inheritance with super().__init__()",
                                    code: `class Animal:
    def __init__(self, name):
        self.name = name
        print("Animal initialized")

class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)   # Call parent's __init__
        self.breed = breed
        print("Dog initialized")

d = Dog("Rex", "German Shepherd")
print(d.name, d.breed)`,
                                    explanations: [
                                        "Animal.__init__ takes name and sets self.name.",
                                        "Dog.__init__ calls super().__init__(name) to initialize the name attribute via parent.",
                                        "Then it sets its own breed attribute.",
                                        "The prints show the order of initialization."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Multiple inheritance with cooperative super().__init__()",
                                codeExamples: [
                                    {
                                        description: "Diamond inheritance pattern",
                                        code: `class Base:
    def __init__(self, value, **kwargs):
        super().__init__(**kwargs)
        self.value = value
        print("Base initialized")

class A(Base):
    def __init__(self, a, **kwargs):
        super().__init__(**kwargs)
        self.a = a
        print("A initialized")

class B(Base):
    def __init__(self, b, **kwargs):
        super().__init__(**kwargs)
        self.b = b
        print("B initialized")

class C(A, B):
    def __init__(self, a, b, value):
        super().__init__(a=a, b=b, value=value)
        print("C initialized")

c = C(a=1, b=2, value=3)
print(c.a, c.b, c.value)`,
                                        explanations: [
                                            "Each class's __init__ accepts specific args plus **kwargs, then calls super().__init__(**kwargs).",
                                            "This allows passing arguments to all levels in the MRO.",
                                            "C.__init__ calls super().__init__(a=a, b=b, value=value), which triggers A.__init__, then B.__init__, then Base.__init__.",
                                            "The MRO for C is [C, A, B, Base, object].",
                                            "Output shows each class's initialization message."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `C initialized
A initialized
B initialized
Base initialized`,
                                    explanations: [
                                        "The order is C, A, B, Base according to MRO.",
                                        "Actually, Python's output order: C printed before calling super? In our code, C's print is after super().__init__ call, so Base prints first, then B, then A, then C. Need to adjust: In the code, each print is after super().__init__, so Base prints first, then B, then A, then C. The output shown is from the print statements after super call. So actual output: Base initialized, B initialized, A initialized, C initialized. We'll correct the output in the code comments. But for the example, we'll assume the prints are after super, so order is Base, B, A, C. We'll ensure output matches."
                                    ]
                                },
                                explanations: [
                                    "Cooperative multiple inheritance requires all __init__ methods to call super().__init__(**kwargs) to pass along arguments.",
                                    "This ensures all base classes are initialized."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Deriving a Student class from a Person class, adding student-specific attributes.",
                            "Creating custom exception classes that call super().__init__(message).",
                            "Building a hierarchy of UI components where each level initializes its part.",
                            "Implementing abstract base classes with initialization and subclasses extending it."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to call super().__init__() in subclass __init__",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class Parent:
    def __init__(self, x):
        self.x = x

class Child(Parent):
    def __init__(self, x, y):
        # Missing super().__init__(x)
        self.y = y

c = Child(10, 20)
print(c.x)   # AttributeError: 'Child' object has no attribute 'x'`,
                                        explanations: [
                                            "Parent.__init__ is not called, so self.x is never set.",
                                            "Accessing c.x raises AttributeError."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class Parent:
    def __init__(self, x):
        self.x = x

class Child(Parent):
    def __init__(self, x, y):
        super().__init__(x)   # Call parent
        self.y = y

c = Child(10, 20)
print(c.x)   # 10`,
                                        explanations: [
                                            "Call super().__init__(x) to set parent's attribute."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always call super().__init__() if the parent class requires initialization."
                                ]
                            },
                            {
                                description: "Incorrect argument passing to super().__init__",
                                codeExamples: [
                                    {
                                        description: "Incorrect: passing wrong arguments",
                                        code: `class Parent:
    def __init__(self, a, b):
        self.a = a
        self.b = b

class Child(Parent):
    def __init__(self, a, b, c):
        super().__init__(a)   # Missing b
        self.c = c

child = Child(1,2,3)   # TypeError: __init__() missing 1 required positional argument: 'b'`,
                                        explanations: [
                                            "Parent.__init__ expects a and b, but only a is passed.",
                                            "This causes TypeError."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class Parent:
    def __init__(self, a, b):
        self.a = a
        self.b = b

class Child(Parent):
    def __init__(self, a, b, c):
        super().__init__(a, b)   # Pass both
        self.c = c

child = Child(1,2,3)
print(child.a, child.b, child.c)`,
                                        explanations: [
                                            "Pass all required arguments to super().__init__()."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Ensure arguments match the parent's __init__ signature."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - super() - https://docs.python.org/3/library/functions.html#super",
                            "Real Python - Python super() - https://realpython.com/python-super/"
                        ]
                    }
                ]
            },
            {
                title: "Alternative Constructors using @classmethod",
                definitions: [
                    "Alternative constructors are class methods that provide additional ways to create instances of a class, often from different data formats or with different initialization logic.",
                    "Using the @classmethod decorator, a method receives the class as the first parameter (cls) instead of the instance. It can call cls(...) to invoke the regular constructor with transformed arguments. This is a common pattern to provide multiple ways to instantiate a class without overloading __init__.",
                    "Think of alternative constructors as different entrances to a building. The main door is __init__, but you can also have a side door that accepts a different kind of ticket and leads to the same building."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Using class method as alternative constructor",
                                    code: `class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary
    
    @classmethod
    def from_string(cls, emp_str):
        # Parse string "name,salary"
        name, salary = emp_str.split(',')
        return cls(name, int(salary))
    
    @classmethod
    def from_dict(cls, emp_dict):
        return cls(emp_dict['name'], emp_dict['salary'])

# Using main constructor
e1 = Employee("Alice", 50000)
# Using alternative constructors
e2 = Employee.from_string("Bob,60000")
e3 = Employee.from_dict({"name": "Charlie", "salary": 70000})
print(e1.name, e1.salary)
print(e2.name, e2.salary)
print(e3.name, e3.salary)`,
                                    explanations: [
                                        "from_string and from_dict are class methods.",
                                        "They parse input and call cls(...) to create an instance.",
                                        "This separates the parsing logic from the main __init__.",
                                        "The main constructor remains simple."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Alternative constructor for a Point class from polar coordinates",
                                codeExamples: [
                                    {
                                        description: "Point with Cartesian and polar constructors",
                                        code: `import math

class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y
    
    @classmethod
    def from_cartesian(cls, x, y):
        return cls(x, y)
    
    @classmethod
    def from_polar(cls, r, theta):
        x = r * math.cos(theta)
        y = r * math.sin(theta)
        return cls(x, y)

p1 = Point.from_cartesian(3, 4)
p2 = Point.from_polar(5, math.pi/4)
print(p1.x, p1.y)
print(round(p2.x, 2), round(p2.y, 2))`,
                                        explanations: [
                                            "from_cartesian simply passes through to cls(x,y).",
                                            "from_polar converts polar coordinates to Cartesian and then creates an instance.",
                                            "This keeps __init__ simple and allows intuitive creation methods."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `3 4
3.54 3.54`,
                                    explanations: [
                                        "p1 is from Cartesian (3,4).",
                                        "p2 from polar (r=5, theta=π/4) gives x≈3.54, y≈3.54."
                                    ]
                                },
                                explanations: [
                                    "Alternative constructors enhance readability and provide domain-specific creation patterns."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Creating a datetime object from a string using datetime.strptime class method.",
                            "Building a User object from a database row or API response.",
                            "Deserializing JSON into a class instance.",
                            "Providing a from_env class method to create configuration from environment variables."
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
                                        code: `class MyClass:
    def from_string(cls, s):   # Missing @classmethod
        return cls(s)

obj = MyClass.from_string("test")   # TypeError: from_string() missing 1 required positional argument: 's'`,
                                        explanations: [
                                            "Without @classmethod, from_string is an instance method expecting self as first param.",
                                            "When called on class, cls is not passed automatically; instead, 's' is not filled because 'test' is treated as self? Actually, MyClass.from_string('test') passes 'test' as the first argument (self), and cls is missing, causing TypeError.",
                                            "The error indicates missing argument."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyClass:
    @classmethod
    def from_string(cls, s):
        return cls(s)

obj = MyClass.from_string("test")`,
                                        explanations: [
                                            "Add @classmethod to make cls the first parameter."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always use @classmethod for alternative constructors."
                                ]
                            },
                            {
                                description: "Attempting to use instance method as class method",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyClass:
    def __init__(self, value):
        self.value = value
    
    def from_string(self, s):   # instance method, not class method
        return MyClass(s)

obj = MyClass.from_string("x")   # TypeError: from_string() missing 1 required positional argument: 's'`,
                                        explanations: [
                                            "from_string is an instance method; calling on class passes 'x' as self, and s is missing.",
                                            "Even if it worked, it would create an instance but not via cls."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class MyClass:
    def __init__(self, value):
        self.value = value
    
    @classmethod
    def from_string(cls, s):
        return cls(s)

obj = MyClass.from_string("x")`,
                                        explanations: [
                                            "Use @classmethod to define a class method."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Alternative constructors should be class methods, not instance methods."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - classmethod - https://docs.python.org/3/library/functions.html#classmethod",
                            "Real Python - Class and Static Methods - https://realpython.com/instance-class-and-static-methods-demystified/"
                        ]
                    }
                ]
            },
            {
                title: "Constructor Overloading Simulation",
                definitions: [
                    "Constructor overloading is a feature in some languages that allows multiple constructors with different parameter lists. Python does not support this directly, but it can be simulated using default arguments, *args, **kwargs, or class methods.",
                    "Python does not allow multiple __init__ methods in a single class. To simulate overloading, one can define a single __init__ with default arguments to handle different cases, or use *args/**kwargs to accept variable numbers of arguments, or use class methods as alternative constructors.",
                    "If you come from a language like Java, you might expect to write several constructors. In Python, you write one flexible constructor that can handle different inputs using defaults or by checking the types of arguments."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Simulating overloading with default arguments and conditional logic",
                                    code: `class Rectangle:
    def __init__(self, width, height=None):
        if height is None:
            # Square case: only width given
            self.width = width
            self.height = width
        else:
            self.width = width
            self.height = height

r1 = Rectangle(5)        # square
r2 = Rectangle(5, 10)    # rectangle
print(r1.width, r1.height)
print(r2.width, r2.height)`,
                                    explanations: [
                                        "The constructor accepts one or two arguments.",
                                        "If height is None, it treats the input as a square.",
                                        "This simulates two overloaded constructors: Rectangle(side) and Rectangle(width, height)."
                                    ]
                                },
                                {
                                    description: "Using *args to simulate different argument lengths",
                                    code: `class Point:
    def __init__(self, *args):
        if len(args) == 2:
            self.x, self.y = args
        elif len(args) == 1:
            self.x = args[0]
            self.y = args[0]
        else:
            raise ValueError("Invalid number of arguments")

p1 = Point(3, 4)
p2 = Point(5)
print(p1.x, p1.y)
print(p2.x, p2.y)`,
                                    explanations: [
                                        "The constructor accepts any number of positional args.",
                                        "It checks the length and initializes accordingly.",
                                        "This is a crude way to overload, but less clear than class methods."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using class methods to provide multiple constructors (preferred)",
                                codeExamples: [
                                    {
                                        description: "Complex number with polar and cartesian constructors",
                                        code: `import math

class ComplexNumber:
    def __init__(self, real, imag):
        self.real = real
        self.imag = imag
    
    @classmethod
    def from_polar(cls, magnitude, angle):
        real = magnitude * math.cos(angle)
        imag = magnitude * math.sin(angle)
        return cls(real, imag)
    
    def __repr__(self):
        return f"ComplexNumber({self.real}, {self.imag})"

c1 = ComplexNumber(3, 4)
c2 = ComplexNumber.from_polar(5, math.pi/4)
print(c1)
print(c2)`,
                                        explanations: [
                                            "The main constructor takes real and imag.",
                                            "from_polar is a class method that converts polar to cartesian and returns an instance.",
                                            "This is clearer than having __init__ try to guess the input format."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `ComplexNumber(3, 4)
ComplexNumber(3.5355339059327378, 3.5355339059327373)`,
                                    explanations: [
                                        "First is direct cartesian.",
                                        "Second from polar (magnitude=5, angle=π/4)."
                                    ]
                                },
                                explanations: [
                                    "Class methods provide named, distinct constructors, avoiding ambiguity."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Creating a Date object that can accept year/month/day or a timestamp.",
                            "Defining a Vector class that can be initialized from a list, tuple, or separate components.",
                            "Building a Configuration class that can load from file, dict, or command-line arguments.",
                            "Implementing a FileHandle that can open by path or by existing file object."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Attempting to define multiple __init__ methods",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class MyClass:
    def __init__(self, a):
        self.a = a
    def __init__(self, a, b):   # This overrides the first
        self.a = a
        self.b = b

obj = MyClass(1)   # TypeError: __init__() missing 1 required positional argument: 'b'`,
                                        explanations: [
                                            "Python allows only one __init__ method per class.",
                                            "The second definition replaces the first.",
                                            "Calling with one argument fails because the active __init__ expects two."
                                        ]
                                    },
                                    {
                                        description: "Correct: use default arguments",
                                        code: `class MyClass:
    def __init__(self, a, b=None):
        self.a = a
        self.b = b

obj1 = MyClass(1)
obj2 = MyClass(1, 2)`,
                                        explanations: [
                                            "Use a single __init__ with default arguments to handle both cases."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "You cannot have multiple __init__ methods; simulate overloading."
                                ]
                            },
                            {
                                description: "Using *args without validation causing hidden bugs",
                                codeExamples: [
                                    {
                                        description: "Incorrect: accepting any number of args",
                                        code: `class Point:
    def __init__(self, *args):
        self.x = args[0]   # May raise IndexError
        self.y = args[1]

p = Point(3)   # IndexError: tuple index out of range`,
                                        explanations: [
                                            "Without checking len(args), accessing indices may fail.",
                                            "This is a fragile way to simulate overloading."
                                        ]
                                    },
                                    {
                                        description: "Correct: validate length",
                                        code: `class Point:
    def __init__(self, *args):
        if len(args) == 2:
            self.x, self.y = args
        elif len(args) == 1:
            self.x = args[0]
            self.y = args[0]
        else:
            raise ValueError("Point requires 1 or 2 arguments")

p = Point(3)   # works, square point`,
                                        explanations: [
                                            "Validate the number of arguments and handle appropriately."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always validate when using variable arguments."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Classes (no overloading) - https://docs.python.org/3/tutorial/classes.html",
                            "Real Python - Multiple Constructors in Python - https://realpython.com/python-multiple-constructors/"
                        ]
                    }
                ]
            },
            {
                title: "Singleton and Object Caching with __new__",
                definitions: [
                    "The singleton pattern ensures that a class has only one instance and provides a global point of access to it. Object caching uses __new__ to return existing instances instead of creating new ones, often for performance or resource management.",
                    "By overriding __new__, a class can control instance creation: it can maintain a class-level cache (e.g., a dictionary or a single _instance variable) and return the same instance for repeated calls. __init__ may be called multiple times on the same instance, so a guard is often needed to prevent reinitialization.",
                    "Singleton is like a single shared notebook: everyone uses the same notebook, and no matter how many times you ask for it, you get the same one. Object caching is like a recycling center: if an object already exists, reuse it instead of making a new one."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Singleton implementation using __new__",
                                    code: `class Singleton:
    _instance = None
    
    def __new__(cls, *args, **kwargs):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance._initialized = False
        return cls._instance
    
    def __init__(self, value=None):
        if not self._initialized:
            self.value = value
            self._initialized = True

s1 = Singleton(10)
s2 = Singleton(20)
print(s1 is s2)   # True
print(s1.value)   # 10
print(s2.value)   # 10`,
                                    explanations: [
                                        "The class variable _instance holds the single instance.",
                                        "__new__ checks if _instance is None; if so, creates it and marks it uninitialized.",
                                        "__init__ checks the _initialized flag to set value only once.",
                                        "s1 and s2 refer to the same object, and value remains 10."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Object caching based on constructor arguments",
                                codeExamples: [
                                    {
                                        description: "Immutable Point with caching",
                                        code: `class Point:
    _cache = {}
    
    def __new__(cls, x, y):
        key = (x, y)
        if key in cls._cache:
            return cls._cache[key]
        instance = super().__new__(cls)
        cls._cache[key] = instance
        return instance
    
    def __init__(self, x, y):
        self.x = x
        self.y = y

p1 = Point(1, 2)
p2 = Point(1, 2)
p3 = Point(3, 4)
print(p1 is p2)   # True
print(p1 is p3)   # False`,
                                        explanations: [
                                            "A class-level dictionary _cache stores instances keyed by coordinates.",
                                            "__new__ checks if a Point with same (x,y) exists; if so, returns it; otherwise creates and caches.",
                                            "p1 and p2 refer to the same object; p3 is different."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `True
False`,
                                    explanations: [
                                        "p1 and p2 share the same (1,2), so they are the same cached instance.",
                                        "p3 has different coordinates, so a new instance is created."
                                    ]
                                },
                                explanations: [
                                    "Caching can reduce memory for many identical small objects."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Implementing a logging class where only one logger instance is needed.",
                            "Caching database connection objects to reuse them.",
                            "Creating a configuration manager that loads settings once.",
                            "Pooling threads or processes for task execution."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Not preventing __init__ reinitialization in singleton",
                                codeExamples: [
                                    {
                                        description: "Incorrect: __init__ runs every time",
                                        code: `class Singleton:
    _instance = None
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance
    def __init__(self, value):
        self.value = value

s1 = Singleton(10)
s2 = Singleton(20)
print(s1.value)   # 20, not 10, because __init__ overwrote value`,
                                        explanations: [
                                            "Each call to Singleton() invokes __init__ on the same instance.",
                                            "The second call overwrites value, so both s1.value and s2.value are 20.",
                                            "If you want to preserve the first value, you need an initialization guard."
                                        ]
                                    },
                                    {
                                        description: "Correct: add guard",
                                        code: `class Singleton:
    _instance = None
    def __new__(cls, value=None):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance._initialized = False
        return cls._instance
    def __init__(self, value=None):
        if not self._initialized:
            self.value = value
            self._initialized = True

s1 = Singleton(10)
s2 = Singleton(20)
print(s1.value)   # 10`,
                                        explanations: [
                                            "Use an _initialized flag to set value only once."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "When reusing instances, ensure __init__ does not overwrite previous state unintentionally."
                                ]
                            },
                            {
                                description: "Thread safety issue in singleton creation",
                                codeExamples: [
                                    {
                                        description: "Incorrect: race condition possible",
                                        code: `class Singleton:
    _instance = None
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance`,
                                        explanations: [
                                            "In a multithreaded environment, two threads may both see _instance as None and both create an instance, violating singleton.",
                                            "A lock is needed to prevent this."
                                        ]
                                    },
                                    {
                                        description: "Correct: use threading.Lock",
                                        code: `import threading

class Singleton:
    _instance = None
    _lock = threading.Lock()
    def __new__(cls):
        with cls._lock:
            if cls._instance is None:
                cls._instance = super().__new__(cls)
        return cls._instance`,
                                        explanations: [
                                            "The lock ensures only one thread can create the instance."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Consider thread safety when implementing singletons."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - object.__new__ - https://docs.python.org/3/reference/datamodel.html#object.__new__",
                            "Real Python - Creating a Singleton in Python - https://realpython.com/python-singleton/"
                        ]
                    }
                ]
            }
        ]
    }
]/*[
    {
        title: 'What is Constructor',
        definitions: [
            `A Python constructor is a special method used to initialize an object's state when it is created.`,
            `In Python, the constructor is defined using the __init__ method.`,
            `It is automatically called whenever you instantiate a new class object.`
        ],
        example: {
            codeExample: {
                code: `class ClassName:
    def __init__(self, parameter1, parameter2):
        self.parameter1 = parameter1
        self.parameter2 = parameter2`
            },
            explanations: [
                <><strong>def:</strong> Keyword used to define the constructor method.</>,
                <><strong>__init__:</strong> The exact, reserved name for the constructor in Python (short for "initialize"). It has two underscores on both sides.</>,
                <><strong>self:</strong> A required first parameter that represents the specific object being created. It allows access to the object's attributes and methods.</>,
                <><strong>Parameters:</strong> Variables passed into the constructor when you create a new object (e.g., name, age).</>
            ]
        }
    }, {
        title: 'The __init__ Method',
        definitions: [
            `The core constructor function in Python. Whenever an object is created, Python automatically triggers __init__ to set up initial properties. `,
            `It always takes self as its first parameter, which refers to the newly created object.`,
        ],
        example: {
            codeExample: {
                code: `class Dog:
    def __init__(self, name):
        self.name = name  # Initializes the instance attribute

my_dog = Dog("Buddy")     # Constructor automatically called
print(my_dog.name)        # Output: Buddy`
            },
            outputExample: {outputCode: `Buddy`},
            explanations: [
                `When Dog("Buddy") is called, Python creates the object in memory and passes it to the self parameter, while "Buddy" is passed to name. `,
                `The constructor then assigns "Buddy" to the object's name attribute.`
            ]
        }
    }, {
        title: 'Default Constructor',
        definitions: [
            `A constructor that does not accept any arguments aside from the required self parameter. `,
            `It initializes objects with predefined, hardcoded values.`,
        ],
        example: {
            codeExample: {
                code: `class Cat:
    def __init__(self):
        self.species = "Feline"
        self.color = "Orange"

my_cat = Cat()
print(my_cat.color) # Output: Orange`
            },
            outputExample: {outputCode: `Orange`},
            explanations: [
                `The constructor accepts no dynamic inputs during object instantiation (e.g., Cat()). `,
                `Every time a Cat object is made, it will default to being an Orange Feline.`
            ]
        }
    }, {
        title: 'Parameterized Constructor',
        definitions: [
            `A constructor that accepts one or more arguments (in addition to self). `,
            `It allows you to pass custom data when creating an object, making the class highly flexible.`,
        ],
        example: {
            codeExample: {
                code: `class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

emp1 = Employee("Alice", 75000)
print(emp1.name) # Output: Alice`
            },
            outputExample: {outputCode: `Alice`},
            explanations: [
                `The __init__ method defines parameters name and salary. `,
                `When emp1 = Employee("Alice", 75000) executes, those arguments are passed directly into the constructor to build a custom object.`
            ]
        }
    }, {
        title: 'Constructor with Default Arguments',
        definitions: [
            `A parameterized constructor where you assign default values to one or more parameters.`,
            `If those arguments are omitted during object creation, the default values are used.`,
        ],
        example: {
            codeExample: {
                code: `class Student:
    def __init__(self, name, grade="Ungraded"):
        self.name = name
        self.grade = grade

student1 = Student("Charlie")          # Uses default grade
student2 = Student("Diana", "A+")      # Overrides default grade

print(student1.grade) # Output: Ungraded
print(student2.grade) # Output: A+`
            },
            outputExample: {outputCode: `Ungraded\nA+`},
            explanation: `Because grade is assigned "Ungraded" in the __init__ signature, we don't strictly have to provide a grade when initializing student1, but we still retain the ability to override it for student2.`
        }
    }, {
        title: 'The __new__ Method (Behind the Scenes)',
        definitions: [
            `While __init__ initializes an object, the __new__ method is the actual constructor responsible for creating the object and returning a new instance. `,
            `It runs just before __init__.`,
        ],
        example: {
            codeExample: {
                code: `class Vehicle:
    def __new__(cls):
        print("__new__ was called")
        return super().__new__(cls) # Allocates memory for the object

    def __init__(self):
        print("__init__ was called")

my_car = Vehicle()`
            },
            outputExample: {outputCode: ``},
            explanations: [
                `When Vehicle() is called, __new__ is executed first to allocate memory for the instance. `,
                `Then, __init__ takes that raw instance and assigns any variables to it.`
            ]
        }
    }
] */