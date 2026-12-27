import { type Components } from "../../../../components/Documentation"

export const CSInheritance: Components[] = [
    {
        title: 'What is Inheritance?', definitions: [
            'Inheritance is one of the pillars of Object-Oriented Programming (OOP). ',
            'It allows a new class (the Derived or Child class) to adopt the properties, methods, and behaviors of an existing class (the Base or Parent class).',
            'This promotes code reusability and establishes an **"is-a" relationship** (e.g., a `Dog` is an `Animal`).'
        ]
    }, {
        title: 'Single Inheritance', definitions: [
            'A design where a derived class inherits from exactly one base class. ',
            'C# does not support multiple inheritance of classes (a class cannot inherit from more than one class directly) to avoid complexity and ambiguity.'
        ], example: {
            codeExamples: [
                {code: `// Base Class\npublic class Vehicle\n{\n    public string Brand = "Generic";\n
    public void Honk()\n    {\n        Console.WriteLine("Beep beep!");\n    }\n}\n
// Derived Class\npublic class Car : Vehicle\n{\n    public string ModelName = "Mustang";\n}`},
                {description: 'Usage', code: `Car myCar = new Car();\nmyCar.Honk(); // Inherited method\nConsole.WriteLine($"{myCar.Brand} {myCar.ModelName}");`}
            ],
            outputExample: {outputCode: `Generic Mustang`}, explanations: [
                'The colon (`:`) syntax denotes inheritance. `public class Car : Vehicle` means `Car` inherits from `Vehicle`.',
                '`Car` automatically gains access to the `Brand` field and the `Honk()` method without re-writing them.'
            ]
        }
    }, {
        title: 'Multilevel Inheritance', definitions: [
            'A mechanism where a derived class inherits from a base class, which in turn inherits from another base class. ',
            'This forms an inheritance chain.'
        ], example: {
            codeExamples: [
                {code: `// Top-level Base Class\npublic class Animal\n{\n    public void Eat() => Console.WriteLine("Eating...");\n}\n
// Intermediate Derived Class\npublic class Dog : Animal\n{\n    public void Bark() => Console.WriteLine("Barking...");\n}\n
// Bottom-level Derived Class\npublic class Puppy : Dog\n{\n    public void Weep() => Console.WriteLine("Weeping...");\n}`},
                {description: 'Usage', code: `// Usage\nPuppy myPuppy = new Puppy();\n
myPuppy.Eat();  // From Animal\nmyPuppy.Bark(); // From Dog\nmyPuppy.Weep(); // From Puppy`}
            ],
            outputExample: {outputCode: `Eating...\nBarking...\nWeeping...`}, explanations: [
                '`Puppy` inherits from `Dog`, and `Dog` inherits from `Animal`.',
                'Therefore, `Puppy` has access to all public/protected members of both `Dog` and `Animal` via transitive inheritance.'
            ]
        }
    }, {
        title: 'Hierarchical Inheritance', definitions: [
            'A structure where multiple derived classes inherit from a **single** base class.',
            'This allows different specialized classes to share a common foundation.'
        ], example: {
            codeExamples: [
                {code: `public class Shape\n{\n    public string Color = "Red";\n}\n
public class Circle : Shape\n{\n    public double Radius = 5.0;\n}\n
public class Square : Shape\n{\n    public double SideLength = 4.0;\n}`},
                {description: 'Usage', code: `Circle circle = new Circle();\nSquare square = new Square();`}
            ],
            explanations: [
                'Both `Circle` and `Square` are siblings. They look up to `Shape` as their parent.',
                'They share the base `Color` property but maintain their own unique properties (`Radius` vs `SideLength`).'
            ]
        }
    }, {
        title: 'Interface Inheritance (Multiple Inheritance Workaround)', definitions: [
            'While C# prevents a class from inheriting from multiple *classes*, it completely allows a class to implement multiple interfaces.',
            'This provides a safe way to mimic multiple inheritance without the diamond dependency problem.'
        ], example: {
            codeExamples: [
                {code: `public interface ISwimmable\n{\n    void Swim();\n}\n
public interface IFlyable\n{\n    void Fly();\n}\n
// Implementing multiple interfaces
public class Duck : ISwimmable, IFlyable\n{\n    public void Swim() => Console.WriteLine("Duck swimming.");\n    public void Fly() => Console.WriteLine("Duck flying.");\n}`},
            ],
            explanations: [
                '`Duck` implements both `ISwimmable` and `IFlyable`.',
                'The class is contractually obligated to provide concrete implementations for the `Swim()` and `Fly()` methods defined by those interfaces.'
            ]
        }
    }, {
        title: 'Method Overriding (`virtual` and `override`)', definitions: [
            'Allows a derived class to provide a specific implementation of a method that is already provided by its base class.',
            'The base class method must be marked `virtual`, and the derived class method must use the `override` keyword.'
        ], example: {
            codeExamples: [
                {code: `public class Employee\n{\n    public double BaseSalary = 50000;\n\n    // Virtual method allows overriding\n    public virtual double GetSalary()\n    {\n        return BaseSalary;\n    }\n}\n
public class Manager : Employee\n{\n    // Overriding the base method\n    public override double GetSalary()\n    {\n        return BaseSalary + 20000; // Salary with manager bonus\n    }\n}`},
            ],
            explanations: [
                'The `virtual` keyword indicates: *"This method can be rewritten by child classes."*',
                'The `override` keyword indicates: *"I am replacing the parent\'s logic with my own."*',
                'If you create an `Employee emp = new Manager();`, calling `emp.GetSalary()` will correctly trigger the `Manager` version due to polymorphism.'
            ]
        }
    }, {
        title: 'Method Hiding / Shadowing (`new` keyword)', definitions: [
            'If a child class defines a method with the exact same signature as a method in the parent class *without* overriding it, it hides the parent method.',
            'C# utilizes the `new` keyword to explicitly acknowledge that this hiding is intentional.'
        ], example: {
            codeExamples: [
                {code: `public class Parent\n{\n    public void Show() => Console.WriteLine("Parent Show");\n}\n
public class Child : Parent\n{\n    // Hiding the parent method explicitly\n    public new void Show() => Console.WriteLine("Child Show");\n}`},
                {description: 'Usage', code: `Parent normalChild = new Child();\nnormalChild.Show(); // Outputs: "Parent Show" (Early Binding)\n
Child explicitChild = new Child();\nexplicitChild.Show(); // Outputs: "Child Show"`}
            ],
            outputExample: {outputCode: ``}, explanations: [
                'Unlike `override`, method hiding depends on the **reference type** rather than the actual object type.',
                'When cast to a `Parent` reference, the hidden parent method is still executed. Use `new` carefully, as it can occasionally confuse API users.'
            ]
        }
    }, {
        title: 'Preventing Inheritance (`sealed` keyword)', definitions: [
            'The `sealed` modifier prevents other classes from inheriting from a class.',
            'It can also be applied to specific methods or properties that override a base class member to prevent further overriding down the chain.'
        ], example: {
            codeExamples: [
                {code: `public sealed class SecuritySystem\n{\n    public void Authenticate() => Console.WriteLine("Secured.");\n}\n
// Compilation Error: 'AdminSystem': cannot derive from sealed type 'SecuritySystem'
// public class AdminSystem : SecuritySystem { } `},
            ],
            explanations: [
                'Marking `SecuritySystem` as `sealed` shuts down the possibility of any subclassing.',
                'This is incredibly helpful for security optimizations, preventing unintended logic tampering, and unlocking minor runtime performance gains.'
            ]
        }
    }
]

/*
## Quick Reference Summary Table

| Keyword / Concept | Access Modifier Scope | Purpose |
| --- | --- | --- |
| `:` | Class Declaration | Establishes an inheritance or interface implementation connection. |
| `protected` | Class Member Access | Keeps a member private to the outside world, but fully visible to derived classes. |
| `virtual` | Base Class Method | Authorizes child classes to overwrite the method logic via polymorphism. |
| `override` | Derived Class Method | Implements specialized logic for a base `virtual` or `abstract` method. |
| `new` | Derived Class Method | Intentionally hides an un-virtualized parent method with a clean signature swap. |
| `sealed` | Class or Method | Freezes the hierarchy; stops further inheritance or method overriding dead in its tracks. |
*/