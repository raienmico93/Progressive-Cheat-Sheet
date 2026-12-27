import { type Components } from "../../../../components/Documentation"

export const CSStructs: Components[] = [
    {
        title: 'What is Structs?', definitions: [
            'A structs in C# is a user-defined type designed to encapsulate small groups of related variables.',
            'While they look incredibly similar to classes, they are fundamentally different under the hood: classes are reference types, whereas structs are value types.',
            'Structs are ideal for small, data-centric structures that are short-lived or rarely modified.'
        ], example: {
            codeExamples: [
                {code: `public struct Coords\n{\n    public int X;\n    public int Y;\n\n    public void Display()\n    {\n        Console.WriteLine($"X: {X}, Y: {Y}");\n    }\n}`},
                {description: "Usage", code: `Coords point;\n\npoint.X = 10;\npoint.Y = 20;\npoint.Display();`}
            ],
            outputExample: {outputCode: `X: 10, Y: 20`},explanations: [
                'Declared using the `struct` keyword instead of `class`.',
                'Notice we can instantiate it *without* the `new` keyword (e.g., `Coords point;`).',
                'However, if you don\'t use `new`, you must manually initialize all public fields before calling any methods, otherwise, the compiler will complain.'
            ]
        }
    }, {
        title: 'Struct Memory Allocation (Value Type Behavior)', definitions: [
            'When you assign one struct variable to another, C# creates an absolute copy of the value.',
            'This is entirely different from a class, where copying a variable merely copies the *reference* (pointer) to the same memory location.'
        ], example: {
            codeExamples: [
                {code: `public struct Vector2D\n{\n    public int X;\n    public int Y;\n}`},
                {description: "Usage", code: `Vector2D v1 = new Vector2D { X = 5, Y = 10 };\nVector2D v2 = v1; // Copying the value!\n\nv2.X = 99; // Modifying v2\n
Console.WriteLine(v1.X); // Output: 5\nConsole.WriteLine(v2.X); // Output: 99`}
            ],
            outputExample: {outputCode: `5\n99`},explanations: [
                'When `v2 = v1;` executes, C# duplicates the memory of `v1` on the Stack.',
                'Consequently, changing `v2.X` to `99` leaves `v1.X` completely untouched. If `Vector2D` were a class, `v1.X` would have also changed to `99`.'
            ]
        }
    }, {
        title: 'Struct Constructors (Modern C# updates)', definitions: [
            'Structs can have parameterized constructors to initialize fields.',
            'Historically, C# did not allow parameterless constructors in structs, but modern C# (C# 10+) explicitly allows them.'
        ], example: {
            codeExamples: [
                {code: `public struct ColorRGB\n{\n    public byte R;\n    public byte G;\n    public byte B;\n
    // Parameterless Constructor (C# 10+)\n    public ColorRGB()\n    {\n        R = 255;\n        G = 255;\n        B = 255;\n    }\n
    // Parameterized Constructor\n    public ColorRGB(byte r, byte g, byte b)\n    {\n        R = r;\n        G = g;\n        B = b;\n    }\n}`},
                {description: "Usage", code: `ColorRGB white = new ColorRGB(); // Uses parameterless constructor (255, 255, 255)\nColorRGB red = new ColorRGB(255, 0, 0);`}
            ],
            //outputExample: {outputCode: ``},
            explanations: [
                'In modern C#, defining `public ColorRGB()` allows you to override the default value assignment (which normally resets everything to `0` or `null`).',
                'Note: Inside a struct constructor, you must ensure every single field in the struct is definitively assigned a value before control leaves the constructor.'
            ]
        }
    }, {
        title: 'Readonly Struct', definitions: [
            'Enforces immutability. Applying the `readonly` modifier to a struct declaration forces all fields within the struct to be `readonly` as well.',
            'This ensures that once the struct is created, its data can never be altered. It also boosts performance by allowing the compiler to optimize data copying without defense mechanisms.'
        ], example: {
            codeExamples: [
                {code: `public readonly struct ImmutablePoint\n{
    public double X { get; }\n    public double Y { get; }\n\n    public ImmutablePoint(double x, double y)\n    {\n        X = x;\n        Y = y;\n    }\n
    // Attempting to modify fields will cause a compiler error\n    // public void Move(double dx) { X += dx; } \n}`},
                //{description: "Usage", code: ``}
            ],
            explanations: [
                'The `readonly` keyword precedes `struct`.',
                'All properties must omit setters (or use `init`-only setters).',
                'Immutability is highly recommended for structs to prevent accidental side effects when value-copying takes place.'
            ]
        }
    }, {
        title: 'Ref Struct', definitions: [
            'A high-performance structure used for low-allocation or zero-allocation programming (vital for types like `Span<T>`).',
            'A `ref struct` is **stack-only**. It cannot be allocated on the managed heap under any circumstances.',
            'Limitations: Cannot be a element type of an array, cannot be a field of a normal class or normal struct, cannot be used inside `async` methods, and cannot be boxed.'
        ], example: {
            codeExamples: [
                {code: `public ref struct CustomBuffer\n{\n    public Span<int> Data;\n    public int Length;\n\n    public CustomBuffer(Span<int> data)\n    {
        Data = data;\n        Length = data.Length;\n    }\n}`},
            ],
            explanations: [
                '`public ref struct` guarantees that instances of this type live exclusively on the execution stack.',
                'This prevents memory fragmentation and eliminates Garbage Collection (GC) overhead, making it ideal for real-time applications or high-throughput parsing logic.'
            ]
        }
    }, {
        title: 'Primary Constructors in Structs (C# 12+)', definitions: [
            'Enables a concise syntax where constructor parameters are defined directly alongside the struct name.',
            'It removes the boilerplate code required to declare and map fields.'
        ], example: {
            codeExamples: [
                {code: `public struct Currency(string code, decimal rate)\n{\n    public string Code { get; set; } = code;\n    public decimal Rate { get; set; } = rate;\n}`},
                //{description: "Usage", code: `Currency usd = new Currency("USD", 1.0m);`}
            ],
            //outputExample: {outputCode: ``},
            explanations: [
                'The parameters `code` and `rate` are parsed right next to the struct identifier.',
                'These parameters are utilized to initialize the properties `Code` and `Rate` directly upon instantiation.'
            ]
        }
    }, {
        title: '', definitions: [
            '',
            ''
        ], example: {
            codeExamples: [
                {code: ``},
                {description: "Usage", code: ``}
            ],
            outputExample: {outputCode: ``},explanations: [
                '',
                ''
            ]
        }
    }, {
        title: 'Record Struct', definitions: [
            'Introduced in C# 10, a record struct behaves like a standard struct but comes with built-in features for value-based equality and neatly formatted string representations (ToString()).',
            'They can be mutable or immutable (using readonly record struct).'
        ], example: {
            codeExamples: [
                {code: ``},
                {description: "Usage", code: ``}
            ],
            outputExample: {outputCode: ``},explanations: [
                '',
                ''
            ]
        }
    }
]

/*
public readonly record struct Student(string Name, int Grade);

// Usage
var student1 = new Student("Alice", 10);
var student2 = new Student("Alice", 10);

Console.WriteLine(student1); // Outputs: Student { Name = Alice, Grade = 10 }
Console.WriteLine(student1 == student2); // Outputs: True (Value equality)
Use code with caution.Explanation: Even though student1 and student2 are two distinct objects in memory, student1 == student2 evaluates to true because record structs compare the actual values inside them rather than their memory addresses.


## Quick Reference: Struct vs. Class

| Feature | Struct (`struct`) | Class (`class`) |
| --- | --- | --- |
| **Type Category** | Value Type | Reference Type |
| **Memory Location** | Stack (generally) | Heap |
| **Inheritance** | No (cannot inherit or be inherited) | Yes (fully supports OOP inheritance) |
| **Interfaces** | Can implement interfaces | Can implement interfaces |
| **Default Value** | All fields zeroed out by default | `null` |
| **Boxing** | Occurs when cast to an interface or `object` | Never boxes (already a reference) |
*/