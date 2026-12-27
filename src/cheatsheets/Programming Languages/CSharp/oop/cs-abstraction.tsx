import { type Components } from "../../../../components/Documentation"

export const CSAbstraction: Components[] = [
    {
        title: 'What is Abstraction?', definitions: [
            'Abstraction is the object-oriented programming (OOP) principle of hiding the complex, internal implementation details of a system and exposing only the essential features to the user.',
            'It reduces complexity and allows you to focus on *what* an object does rather than *how* it does it.',
            <>In C#, abstraction is primarily achieved using <strong>Abstract Classes</strong> and <strong>Interfaces</strong></>,
        ]
    }, {
        title: 'Abstract Classes', definitions: [
            <>An abstract class is a restricted class declared with the `abstract` keyword that <strong>cannot be instantiated</strong> directly (you cannot use `new` on it).</>,
            'It serves as a blueprint or base class for other classes.',
            'Unlike interfaces, an abstract class can contain a mix of both abstract members (no implementation) and concrete members (full implementation).'
        ], example: {
            codeExamples: [
                {code: `// Abstract Base Class\npublic abstract class Laptop\n{
    // Concrete method (implementation provided)\n    public void PowerOn()\n    {\n        Console.WriteLine("Display lighting up... Booting OS.");\n    }\n
    // Abstract method (no implementation, must be overridden)\n    public abstract void ProcessData();\n}\n
// Derived Class\npublic class GamingLaptop : Laptop\n{
    public override void ProcessData()\n    {\n        Console.WriteLine("Gamer Mode Engaged: Overclocking GPU to process heavy 3D graphics.");\n    }\n}`},
                {description: 'Usage', code: `// Laptop myLaptop = new Laptop(); // ERROR: Cannot create an instance of the abstract class\n
Laptop myGamingRig = new GamingLaptop();\n
myGamingRig.PowerOn();     // Output: Display lighting up... Booting OS.\nmyGamingRig.ProcessData(); // Output: Gamer Mode Engaged: Overclocking GPU...`}
            ],
            outputExample: {outputCode: `Display lighting up... Booting OS\nGamer Mode Engaged: Overclocking GPU to process heavy 3D graphics.`},
            explanations: [
                '`public abstract class Laptop` tells the compiler that this class is incomplete on its own.',
                '`PowerOn()` is a concrete method. Every laptop boots up the same basic way, so we write the code once here to stay **DRY** (Don\'t Repeat Yourself).',
                '`ProcessData()` is marked `abstract`. Because a gaming laptop processes data drastically differently than an ultra-budget office laptop, we leave the implementation blank and force the child class (`GamingLaptop`) to define it using the `override` keyword.'
            ]
        }
    }, {
        title: 'Abstract Methods', definitions: [
            'An abstract method is a method declared inside an abstract class that contains no body block `{}`.',
            'It defines a mandatory signature (name, return type, and parameters) that any non-abstract derived class must implement.'
        ], example: {
            codeExamples: [
                {code: `public abstract class TaxCalculator\n{\n    // Abstract Method\n    public abstract double CalculateTax(double income);\n}\n
public class USATaxCalculator : TaxCalculator\n{\n    // Forced to implement the abstract method\n    public override double CalculateTax(double income)
    {\n        return income * 0.25; // Oversimplified USA flat tax\n    }\n}`},
            ],
            explanations: [
                '`public abstract double CalculateTax(double income);` ends strictly with a semicolon. It acts as a strict contractual demand.',
                'The `USATaxCalculator` class inherits from `TaxCalculator`. If it fails to provide a `public override double CalculateTax` method, the C# compiler will throw a tantrum and refuse to build the project.'
            ]
        }
    }, {
        title: 'Abstract Properties', definitions: [
            'Just like abstract methods, abstract properties define a property signature (getters and/or setters) without providing the actual backing storage or logic.',
            'Child classes must implement the property to define how the data is stored or calculated.'
        ], example: {
            codeExamples: [
                {code: `public abstract class Beverage\n{\n    // Abstract Property\n    public abstract string Temperature { get; }\n}\n
public class IcedCoffee : Beverage\n{\n    // Implementing the abstract read-only property\n    public override string Temperature => "Cold (with ice cubes)";\n}`},
            ],
            explanations: [
                'The `Beverage` class declares that all beverages must have a `Temperature`, but it doesn\'t specify what it is.',
                '`IcedCoffee` implements the property using an expression-bodied member (`=>`), fulfilling the base class\'s requirements.'
            ]
        }
    }, {
        title: 'Interfaces', definitions: [
            'An interface is a 100% abstract contract declared with the `interface` keyword.','It defines a set of peripheral behaviors that a class can choose to adopt.',
            'Interfaces cannot contain instance fields (state). Crucially, while a C# class can only inherit from *one* class, it can implement **multiple interfaces**.',
            'By convention, interface names in C# always start with a capital "I" (e.g., `IMenu`, `IDisposable`).'
        ], example: {
            codeExamples: [
                {code: `public interface IPreach\n{\n    void DeliverSermon();\n}\n
public interface IStreamable\n{\n    void StartLiveStream();\n}\n
// A class implementing multiple interfaces
public class TechPastor : IPreach, IStreamable\n{\n    public void DeliverSermon()\n    {\n        Console.WriteLine("Preaching a message on digital ethics.");\n    }\n
    public void StartLiveStream()\n    {\n        Console.WriteLine("Broadcasting 1080p stream to YouTube and Twitch.");\n    }\n}`},
                {description: 'Usage', code: `IStreamable streamer = new TechPastor();\nstreamer.StartLiveStream(); `}
            ],
            outputExample: {outputCode: `Broadcasting 1080p stream to YouTube and Twitch.`},
            explanations: [
                '`IPreach` and `IStreamable` define purely *what behaviors* are available. They contain no variable definitions or functional code bodies.',
                '`TechPastor` signs both contracts. This allows an instance of `TechPastor` to be treated polymorphicly as either an `IPreach` entity or an `IStreamable` entity depending on the context.'
            ]
        }
    }, {
        title: 'Interface Default Methods (C# 8.0+)', definitions: [
            'Historically, adding a new method to an existing interface would instantly break every single class implementing it.',
            'To solve this, modern C# allows you to add **Default Implementations** inside interfaces.',
            'Classes implementing the interface can optionally override them, but aren\'t forced to.'
        ], example: {
            codeExamples: [
                {code: `public interface ISmartDevice\n{\n    void TurnOn();\n
    // Default Interface Method\n    public void Reboot()\n    {\n        Console.WriteLine("System restarting to default configurations...");\n    }\n}\n
public class SmartLight : ISmartDevice\n{\n    public void TurnOn() => Console.WriteLine("Light bulb is now shining.");\n    // Reboot() is automatically inherited!\n}`},
                {description: 'Usage', code: `ISmartDevice bulb = new SmartLight();\n\nbulb.TurnOn();\nbulb.Reboot(); // Works seamlessly without code inside SmartLight`}
            ],
            outputExample: {outputCode: `Light bulb is now shining.\nSystem restarting to default configurations...`},
            explanations: [
                '`Reboot()` has an explicit code body directly inside the interface.',
                '`SmartLight` only needs to explicitly define `TurnOn()`.',
                'It inherits `Reboot()` for free, preventing backward-compatibility breaking changes across large codebases.'
            ]
        }
    }
]

/*

## Summary: Abstract Class vs. Interface

| Feature | Abstract Class | Interface |
| --- | --- | --- |
| **Inheritance** | A class can inherit from only **one** abstract class. | A class can implement **multiple** interfaces. |
| **Implementation** | Can have both abstract (empty) and concrete (full) methods. | Code-less contracts (though supports Default Methods since C# 8.0). |
| **Fields/State** | Can contain instance variables, constants, and fields. | Cannot contain instance fields or state variables. |
| **Access Modifiers** | Members can be `private`, `protected`, `internal`, `public`, etc. | Members are implicitly `public` by default. |
| **Core Intent** | Defines **what an object is** (identity & shared identity). | Defines **what an object can do** (capability/contract). |
*/