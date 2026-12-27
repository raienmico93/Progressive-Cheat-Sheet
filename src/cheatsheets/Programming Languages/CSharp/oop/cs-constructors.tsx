import { type Components } from "../../../../components/Documentation"

export const CSConstructors: Components[] = [
    {
        title: 'What is Constructor?', definitions: [
            'A constructor is a special method that runs automatically when you create a new instance of a class or struct.',
            'It sets up the initial state of your object',
            'Its main purpose is to initialize the object\'s fields and properties with valid values.',
            'Constructors have the same name as the class and do not have a return type.'
        ]
    }, {
        title: 'Default (Parameterless) Constructor', definitions: [
            'A constructor that takes no arguments.',
            'If you do not write *any* constructor for your class, the C# compiler automatically provides a hidden, default parameterless constructor that initializes numeric fields to `0`, booleans to `false`, and reference types to `null`.',
            'If you write your own parameterless constructor, it overrides the automatic one.'
        ], example: {
            codeExamples: [
                {code: `public class Car\n{\n    public string Model;\n    public int Year;\n
    // Explicit Default Constructor\n    public Car()\n    {\n        Model = "Unknown";\n        Year = 2026;\n    }\n}\n`}, {description: "Usage", code: `Car myCar = new Car();`}],
            explanations: [
                '`public Car()` defines the constructor. Notice there are no parameters inside the parentheses.',
                'When `new Car()` is called, C# allocates memory and immediately runs this block of code.',
                '`myCar.Model` will be `"Unknown"` and `myCar.Year` will be `2026` right out of the gate.'
            ]
        }
    }, {
        title: 'Parameterized Constructor', definitions: [
            'A constructor that accepts one or more arguments.',
            'This allows you to pass custom data to an object at the exact moment you create it, making your objects dynamic and ready for use immediately.'
        ], example: {
            codeExamples: [
                {code: `public class Gamer\n{\n    public string Username;\n    public int Level;\n
    // Parameterized Constructor\n    public Gamer(string username, int level)\n    {\n        Username = username;\n        Level = level;\n    }\n}\n`}, 
                {description: "Usage", code: `Gamer player1 = new Gamer("PixelKnight", 42);`}],
            explanations: [
                'The constructor `public Gamer(string username, int level)` expects a string and an integer.',
                'Inside the constructor, the local arguments (`username`, `level`) are assigned to the object\'s fields (`Username`, `Level`).',
                `**Warning:** Once you define a parameterized constructor, C# will *no longer* automatically generate the default parameterless constructor. 
                If you still want \`new Gamer()\`, you must explicitly write it out.`
            ]
        }
    }, {
        title: 'Copy Constructor', definitions: [
            `C# doesn't have a built-in "copy constructor" keyword, but it's a structural pattern.`,
            `It's a parameterized constructor that takes an instance of the *same class* as an argument.`,
            `It is used to duplicate an existing object's data into a brand-new object.`
        ], example: {
            codeExamples: [
                {code: `public class Playlist\n{\n    public string Name;\n    public int SongCount;\n
    // Parameterized Constructor\n    public Playlist(string name, int songCount)\n    {\n        Name = name;\n        SongCount = songCount;\n    }\n
    // Copy Constructor\n    public Playlist(Playlist existingPlaylist)\n    {\n        Name = existingPlaylist.Name;\n        SongCount = existingPlaylist.SongCount;\n    }\n}\n`}, 
                {description: "Usage", code: `Playlist heavyMetal = new Playlist("Heavy Metal", 50);\nPlaylist workoutMix = new Playlist(heavyMetal); // Cloned!`}],
            explanations: [
                'The copy constructor takes `Playlist existingPlaylist` as a parameter.',
                'It grabs the values from `heavyMetal` and assigns them to the newly instantiated `workoutMix`.',
                'Modifying `workoutMix.Name` later will *not* change `heavyMetal.Name`; they are separate objects in memory.'
            ]
        }
    }, {
        title: 'Static Constructor', definitions: [
            'A constructor used to initialize **static** data members or perform actions that only need to happen once per class, rather than per object.',
            'It is called automatically *exactly once* before the first instance is created or any static members are accessed.',
            'Rules: It cannot have access modifiers (like `public` or `private`), cannot take parameters, and cannot be called directly.'
        ], example: {
            codeExamples: [
                {code: `public class DbConfig\n{\n    public static string ConnectionString;\n
    // Static Constructor\n    static DbConfig()\n    {
        ConnectionString = "Server=MyServer;Database=Production;";\n        Console.WriteLine("Static Constructor Executed!");\n    }\n}\n`}, 
                {description: "Usage", code: `Console.WriteLine(DbConfig.ConnectionString);`}],
            explanations: [
                '`static DbConfig()` initializes the global static property `ConnectionString`.',
                'The moment your code reads `DbConfig.ConnectionString`, the runtime pauses, fires the static constructor, and then returns the value.',
                'If you create 100 objects of a class with a static constructor, the static constructor still only runs **one time**.'
            ]
        }
    }, {
        title: 'Private Constructor', definitions: [
            'A constructor with a `private` access modifier.',
            'This prevents external code from instantiating the class using the `new` keyword.',
            'It is primarily used in utility classes containing only static methods, or to implement the **Singleton Design Pattern** (ensuring only one instance of a class ever exists).'
        ], example: {
            codeExamples: [
                {code: `public class UtilityManager\n{\n    // Private Constructor\n    private UtilityManager() { }\n
    public static void PrintReport()\n    {\n        Console.WriteLine("Report Printed.");\n    }\n}\n`}, 
                {description: "Usage", code: `// UtilityManager manager = new UtilityManager(); // ERROR: Unreachable due to security level
UtilityManager.PrintReport();      // Works perfectly`}],
            explanations: [
                'Because `private UtilityManager()` is locked down, attempting to call `new UtilityManager()` anywhere else in your codebase will result in a compiler error.',
                'This guarantees that the class acts purely as a stateless container for static tools (like `PrintReport`).',
            ]
        }
    }, {
        title: 'Constructor Chaining (`this` keyword)', definitions: [
            'The practice of calling one constructor from another constructor within the *same class*.',
            'This helps avoid repeating initialization logic across multiple overloaded constructors.'
        ], example: {
            codeExamples: [
                {code: `public class Product\n{
    public string Name;\n    public double Price;\n\n    // Base Parameterized Constructor\n    public Product(string name, double price)
    {\n        Name = name;\n        Price = price;\n    }\n
    // Overloaded Constructor chaining to the one above\n    public Product(string name) : this(name, 0.99)\n    {\n        // Any additional specific setup goes here\n    }\n}\n`}, 
                {description: "Usage", code: `Product promoItem = new Product("Sticky Notes"); // Price defaults to 0.99`}],
            explanations: [
                'The syntax `: this(name, 0.99)` tells C#: *"Before running this constructor\'s code block, run the two-parameter constructor first using this name and a default price of 0.99."*',
                'This keeps your code **DRY** (Don\'t Repeat Yourself).',
            ]
        }
    }, {
        title: 'Derived Class Constructor Chaining (`base` keyword)', definitions: [
            'When working with inheritance, a derived (child) class must call its base (parent) class constructor to initialize inherited fields before running its own logic.',
            'This is done using the `base` keyword.'
        ], example: {
            codeExamples: [
                {code: `public class Animal\n{
    public string Name;\n    public Animal(string name)\n    {\n        Name = name;\n    }\n}\n
public class Dog : Animal\n{\n    public string Breed;\n
    // Chaining to Parent Constructor\n    public Dog(string name, string breed) : base(name)\n    {\n        Breed = breed;\n    }\n}\n`}, 
                {description: "Usage", code: `Dog myDog = new Dog("Barkley", "Golden Retriever");`}],
            explanations: [
                '`Dog` inherits `Name` from `Animal`. However, `Animal` requires a `name` during creation.',
                '`: base(name)` passes the `name` argument straight up to the `Animal` constructor.',
                'Once the parent class finishes its setup, the `Dog` constructor executes and assigns `Breed`.'
            ]
        }
    }, {
        title: 'Primary Constructors (C# 12+)', definitions: [
            'A modern, streamlined syntax that allows you to declare constructor parameters directly on the class header line.',
            'This automatically generates backing fields and removes the boilerplate code of assigning arguments to local variables.'
        ], example: {
            codeExamples: [
                {code: `// Declaring constructor parameters directly on the class declaration
public class Employee(string name, double salary)\n{\n    public string Details => $"{name} earns $\{salary} per year.";\n}\n`}, 
                {description: "Usage", code: `Employee emp = new Employee("Alice", 85000);\nConsole.WriteLine(emp.Details);`}],
            explanations: [
                'public class Employee(string name, double salary)` acts as the primary constructor.',
                'The parameters `name` and `salary` are available anywhere inside the class scope for initializing properties or methods.',
                'There is no need to write explicit field mappings (`this.name = name`), making your code highly compact.'
            ]
        }
    }
]

export const CSDestructors: Components[] = [
    {
        title: 'What is Destructor?', definitions: [
            'In C#, destructors (officially called finalizers) are special methods used to clean up an object before it is permanently destroyed by the Garbage Collector (GC).',
            'Unlike languages like C++, you rarely need to write destructors in C# because the .NET Garbage Collector automatically manages memory for managed objects.',
            'Destructors are strictly reserved for releasing unmanaged resources (like operating system file handles, raw window handles, or database connections).'
        ]
    }, {
        title: 'Standard Destructor (Finalizer)', definitions: [
            'A method used to perform cleanup operations on a class instance.',
            'It has the exact same name as the class but is prefixed with a tilde (`~`).',
            'It cannot take parameters, cannot have access modifiers (like `public` or `private`), and cannot be called manually.'
        ],
        example: {
            codeExamples: [
                {code: `public class ResourceWrapper\n{
    // Constructor\n    public ResourceWrapper()\n    {\n        Console.WriteLine("Resource allocated.");\n    }\n
    // Destructor (Finalizer)\n    ~ResourceWrapper()\n    {\n        Console.WriteLine("Destructor called. Unmanaged resources cleaned up.");\n    }\n}`,
                explanations: [
                    '`~ResourceWrapper()` defines the destructor.',
                    'You cannot call `myObject.Destructor()`. Instead, when the object is no longer referenced, the Garbage Collector will eventually discover it and queue it up for execution.'
                ]}, {description: 'Under the hood, the C# compiler implicitly converts a destructor into an override of the `Finalize` method', 
                    code: `protected override void Finalize()\n{\n    try { /* Your destructor code */ }\n    finally { base.Finalize(); }\n}`}
            ]
        },
    }, {
        title: 'Destructors in Inheritance', definitions: [
            'When a class hierarchy exists, destructors are called in the exact reverse order of constructors.',
            'The derived (child) class destructor executes first, followed by the base (parent) class destructor, moving all the way up to `System.Object`.'
        ], example: {
            codeExample: {code: `public class Parent\n{\n    ~Parent() => Console.WriteLine("Parent Destructor Executed.");\n}\n
public class Child : Parent\n{\n    ~Child() => Console.WriteLine("Child Destructor Executed.");\n}`},
            explanations: [
                <>Usage somewhere in code. If an instance of Child is garbage collected, the output will be: <ol>
                    <li>Child Destructor Executed.</li>
                    <li>Parent Destructor Executed.</li>
                </ol></>,
                'When the `Child` object is collected, its finalizer runs first to clean up its specific resources.',
                'Because of the implicit `try-finally` block generated by the compiler, the `base.Finalize()` call is automatically triggered in the `finally` block, ensuring the `Parent` destructor is *always* executed safely right after.'
            ]
        }
    }, {
        title: 'The Modern Industry Standard: The Disposable Pattern', definitions: [
            'Because Garbage Collection is **non-deterministic** (you cannot predict *when* it will run), relying solely on a destructor can cause system resources to stay locked open for too long.',
            'The **Disposable Pattern** combines `IDisposable.Dispose()` (for instant, manual cleanup) with a destructor (as a fallback safety net in case the developer forgets to call `Dispose`).'
        ], example: {
            codeExample: {code: `using System;\n\npublic class AdvancedResourceManager : IDisposable\n{
    private bool _disposed = false;\n
    // 1. Manual Cleanup Method
    public void Dispose()\n    {\n        Dispose(true);\n        // Tell the GC it doesn't need to waste time running the destructor\n        GC.SuppressFinalize(this);\n    }\n
    // 2. The core cleanup logic\n    protected virtual void Dispose(bool disposing)\n    {
        if (_disposed) return;\n
        if (disposing)\n        {\n            // Clean up MANAGED resources here (e.g., large arrays, managed components)\n        }\n
        // Clean up UNMANAGED resources here (e.g., COM objects, safe handles)\n        Console.WriteLine("Unmanaged resources freed.");\n
        _disposed = true;\n    }\n
    // 3. Fallback Destructor\n    ~AdvancedResourceManager()\n    {\n        Dispose(false); // Only clean unmanaged resources\n    }\n}`},
            explanations: [
                'Deterministic Cleanup: If a developer uses a `using` statement or calls `.Dispose()`, `Dispose(true)` is executed immediately. Memory and resources are freed without waiting on the GC.',
                'Non-Deterministic Fallback: If the developer forgets to call `Dispose()`, the GC will eventually call the destructor `~AdvancedResourceManager()`, which triggers `Dispose(false)` to safely release at least the critical unmanaged resources.'
            ]
        }
    }, {
        title: 'Performance Optimization with `GC.SuppressFinalize`', definitions: [
            'Objects that have active destructors are not immediately wiped from memory during the first Garbage Collection pass.',
            'Instead, they are moved to a special **Finalization Queue**, which delays their deletion by a full GC cycle.',
            '`GC.SuppressFinalize` tells the runtime that the object has already been cleaned up manually, allowing it to be deleted immediately, vastly improving performance.'
        ], example: {
            codeExample: {code: `public class OptimizedClass : IDisposable\n{\n    public void Dispose()\n    {\n        // ... clean up resources ...\n
        // Stops the Garbage Collector from calling the destructor
        GC.SuppressFinalize(this);\n    }\n\n    ~OptimizedClass()\n    {\n        // Fallback cleanup\n    }\n}`},
            explanations: [
                'Without `GC.SuppressFinalize(this)`, the object must survive into the next generation of garbage collection just to wait for its destructor to run.',
                'By calling it inside `Dispose()`, you bypass the finalization queue completely. The object is instantly vaporized on the next standard GC collection pass, saving CPU and memory overhead.'
            ]
        }
    }
]

/*
## Quick Summary Cheat Sheet

| Feature | Constructor | Destructor (Finalizer) |
| --- | --- | --- |
| **Purpose** | Initializes an object. | Cleans up unmanaged resources before deletion. |
| **Trigger** | Explicitly called via the `new` keyword. | Automatically called by the Garbage Collector. |
| **Parameters** | Can take parameters (Overloading allowed). | Cannot take parameters (No overloading). |
| **Access Modifiers** | `public`, `private`, `protected`, `internal`, `static`. | None allowed. |
| **Timing** | **Deterministic** (Happens exactly when you say so). | **Non-Deterministic** (Happens whenever the GC feels like it). |
*/