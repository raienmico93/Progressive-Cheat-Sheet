import { type Components } from "../../../../components/Documentation";

export const PythonEncapsulation: Components[] = [
    {
        title: 'What is Encapsulation?',
        definitions: [
            `Encapsulation is an Object-Oriented Programming (OOP) concept that binds data (variables) and methods (functions) into a single unit.`,
            `It restricts direct access to an object's internal components, protecting data from accidental modification.`
        ]
    }, {
        title: 'Public Members',
        definitions: [
            `Accessible from anywhere inside or outside the class.`,
            `There are no prefix underscores.`
        ], 
        example: {
            codeExample: {
                code: `class Student:
    def __init__(self, name):
        self.name = name  # Public attribute

student = Student("Alice")
print(student.name)  # Accessible outside the class`
            },
            outputExample: {outputCode: `Alice`},
            explanations: [
                `Because name has no prefix, it is a public attribute. `,
                `Any part of your program can read or change it freely.`
            ]
        }
    }, {
        title: 'Protected Members',
        definitions: [
            `Accessible within the class and its subclasses (derived classes).`,
            `Denoted by a single leading underscore _.`
        ], 
        example: {
            codeExample: {
                code: `class Employee:
    def __init__(self, name, department):
        self._department = department  # Protected attribute

class Manager(Employee):
    def show_dept(self):
        print(self._department)  # Accessible in subclass

emp = Manager("Bob", "Engineering")
emp.show_dept()         # Output: Engineering
print(emp._department)  # Output: Engineering (Accessible, but a bad practice)`
            },
            outputExample: {outputCode: `Engineering\nEngineering`},
            explanations: [
                `The single underscore is a convention indicating the variable should only be used internally or in child classes. `,
                `Python will not stop you from accessing it directly, but developers consider it a warning sign to avoid doing so.`
            ]
        }
    }, {
        title: 'Private Members',
        definitions: [
            `Strictly restricted. Accessible only within the class itself.`,
            `Denoted by a double leading underscore __.`
        ], 
        example: {
            codeExample: {
                code: `class BankAccount:
    def __init__(self, owner, balance):
        self.owner = owner
        self.__balance = balance  # Private attribute

    # Getter to access private data safely
    def get_balance(self):
        return self.__balance

    # Setter to modify private data safely
    def set_balance(self, amount):
        if amount > 0:    self.__balance = amount
        else:             print("Invalid balance")

account = BankAccount("Charlie", 1000)
# print(account.__balance)  # ERROR: AttributeError

print(account.get_balance())  # Output: 1000
account.set_balance(1500)
print(account.get_balance())  # Output: 1500`
            },
            outputExample: {outputCode: `1000\n1500`},
            explanations: [
                `A private variable cannot be accessed directly from outside the class.`,
                `If you try, Python will throw an AttributeError. To access or update the variable, you must use designated Getter (retrieval) and Setter (modification) methods.`,
                `This allows you to apply validation rules.`
            ]
        }
    },  {
        title: 'Implementation Mechanisms',
        lists: [
            {
                title: 'Getter and Setter Methods (Controlled Access)',
                definition: 'Used to read and modify private/protected attributes safely.',
                example: {
                    codeExample: {code: `class Person:
    def __init__(self, name, age):    # Private
        self.__age = age    

    def get_age(self):                # Getter
        return self.__age  

    def set_age(self, age):           # Setter
        if age > 0: self.__age = age  
        else:       print("Age must be positive")

p = Person("Alice", 25)
print(p.get_age())  # Output: 25

p.set_age(30)
print(p.get_age())  # Output: 30`},
                    outputExample: {outputCode: `25\n30`},
                    explanation: `Encapsulation lets you validate data before updating. Prevents invalid or unsafe changes.`
                }
            }, {
                title: 'Name Mangling',
                definitions: [
                    `When an attribute is declared with a double leading underscore (e.g., __hidden), Python's interpreter automatically transforms the variable's name to _ClassName__hidden.`,
                    `This mechanism protects variables from being accidentally overridden in extended or subclassed classes.`
                ],
                example: {
                    codeExample: {
                        code: `class BankAccount:
    def __init__(self, owner, balance):
        self.owner = owner
        self.__balance = balance  # Private: Triggers name mangling

    def get_balance(self):
        return self.__balance     # Access is perfectly fine inside the class

account = BankAccount("Bob", 5000)

# Trying to access the private variable directly will result in an AttributeError:
# print(account.__balance) 

# Name mangling allows you to bypass protection (NOT recommended, but possible):
print(account._BankAccount__balance)  # Output: 5000`
                    },
                    outputExample: {outputCode: `5000`},
                    explanations: [
                        `Python changes __balance to _BankAccount__balance.`,
                        `If you attempt to access account.__balance externally, Python cannot find it because the name no longer exists in its original form. This proves how encapsulation keeps sensitive data safe from unauthorized direct modification.`
                    ]
                }
            }, {
                title: 'Property Decorators (@property)',
                definitions: [
                    `The Pythonic way to implement getters and setters.`,
                    `They allow you to define methods inside a class, but access and modify them like standard public variables.`
                ],
                example: {
                    codeExample: {
                        code: `class Product:
    def __init__(self, price):
        self._price = price  # Protected variable

    @property
    def price(self):
        return self._price  # Getter

    @price.setter
    def price(self, new_price):
        if new_price < 0:
            raise ValueError("Price cannot be negative!")
        self._price = new_price  # Setter

item = Product(50)
item.price = 45    # Calls setter method behind the scenes
print(item.price)  # Calls getter method behind the scenes`,
                    },
                    outputExample: {outputCode: `45`},
                    explanation: `By decorating the getter with @property and the setter with @property_name.setter, you seamlessly combine the clean syntax of public variables with the secure, controlled behavior of private methods`
                }
            }
        ]
    }
]
