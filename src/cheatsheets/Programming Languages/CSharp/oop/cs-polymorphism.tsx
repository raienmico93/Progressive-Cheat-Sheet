import { type Components } from "../../../../components/Documentation"

export const CSPolymorphism: Components[] = [
    {
        title: 'What is Polymorphism?', definitions: [
            'Polymorphism is a core pillar of Object-Oriented Programming (OOP) derived from Greek words meaning "many forms."',
            'In C#, it allows an object to be treated as an instance of its parent class or an interface it implements, while still executing its own specific behavior at runtime.',
            'Polymorphism is broadly split into two flavors: Compile-time (Static) and Runtime (Dynamic).'
        ]
    }, {
        title: 'I. Compile-Time (Static) Polymorphism', definition: 'The compiler determines exactly which method to execute before the program even runs.', lists: [
            {
                title: 'Method Overloading', definition: 'Creating multiple methods within the *same class* that share the same name but have different signatures (different number, types, or order of parameters).',
                example: {
                    codeExamples: [
                        {code: `public class Calculator\n{\n    // Version 1: Integers\n    public int Add(int a, int b) => a + b;\n
    // Version 2: Three integers\n    public int Add(int a, int b, int c) => a + b + c;\n\n    // Version 3: Doubles\n    public double Add(double a, double b) => a + b;\n}`},
                        {description: 'Usage', code: `Calculator calc = new();\nint sum1 = calc.Add(5, 10);         // Triggers Version 1\ndouble sum2 = calc.Add(5.5, 4.5);   // Triggers Version 3`}
                    ],
                    outputExample: {outputCode: ``},
                    explanations: [
                        'The compiler plays traffic cop. When it sees `calc.Add(5.5, 4.5)`, it matches the `double` arguments to Version 3 at compile time.',
                        'Rule: Changing just the return type (e.g., `public void Add(int a, int b)`) does *not* count as overloading and will trigger a compilation error.'
                    ]
                }
            }, {
                title: 'Operator Overloading', definition: 'Redefining how built-in C# operators (like `+`, `-`, `==`) behave when applied to your own custom classes or structs.',example: {
                    codeExamples: [
                        {code: `public class Point\n{
    public int X { get; set; }\n    public int Y { get; set; }\n\n    public Point(int x, int y) => (X, Y) = (x, y);\n
    // Overloading the '+' operator\n    public static Point operator +(Point p1, Point p2)\n    {\n        return new Point(p1.X + p2.X, p1.Y + p2.Y);\n    }\n}`},
                        {description: 'Usage', code: `Point point1 = new(1, 2);\nPoint point2 = new(3, 4);\nPoint combinedPoint = point1 + point2; // X = 4, Y = 6`}
                    ],
                    outputExample: {outputCode: ``},
                    explanations: [
                        'The `public static Point operator +(...)` syntax instructs C# on how to handle the plus sign between two `Point` objects.',
                        'This allows user-defined classes to seamlessly interact using intuitive, native mathematical syntax.'
                    ]
                }
            }
        ]
    }, {
        title: 'II. Runtime (Dynamic) Polymorphism', 
        definition: 'The behavior of an object is determined on the fly *while the application is running*, based on the actual object type, not the variable declaration.', lists: [
            {
                title: 'Method Overriding (`virtual` and `override`)', definitions: [
                    `A subclass provides a specific, tailored implementation of a method that is already defined in its base class.`,
                    'The base class method must be marked `virtual`, and the subclass method must be marked `override`.'
                ], example: {
                    codeExamples: [
                        {code: `public class Animal\n{\n    public virtual void MakeSound() => Console.WriteLine("Generic animal noise");\n}\n
public class Dog : Animal\n{\n    public override void MakeSound() => Console.WriteLine("Woof! Woof!");\n}\n
public class Cat : Animal\n{\n    public override void MakeSound() => Console.WriteLine("Meow!");\n}`},
                        {description: 'Usage', code: `Animal dynamicAnimal = new Dog();\ndynamicAnimal.MakeSound(); // Outputs: "Woof! Woof!"`}
                    ],
                    outputExample: {outputCode: `Woof! Woof!`},
                    explanations: [
                        '`dynamicAnimal` is stored in an `Animal` type variable, but it points to a `Dog` object in memory.',
                        'Because `MakeSound` is `virtual`, C# waits until runtime, looks at the actual object (`Dog`), and runs the overriden "Woof!" method instead of the generic animal sound.'
                    ]
                }
            }, {
                title: 'Abstract Classes and Methods', definitions: [
                    'An `abstract` class is a half-baked blueprint that cannot be instantiated directly. ',
                    'It can contain `abstract` methods, which have no code body and **must** be implemented by any non-abstract child class.'
                ], example: {
                    codeExamples: [
                        {code: `public abstract class Shape
{
    // No body allowed here
    public abstract double GetArea(); 
}

public class Circle : Shape
{
    public double Radius { get; set; }
    public Circle(double radius) => Radius = radius;

    public override double GetArea() => Math.PI * Radius * Radius;
}`},
                        {description: 'Usage', code: `Shape myShape = new Circle(5);\nConsole.WriteLine(myShape.GetArea()); // Calculates area of the circle`}
                    ],
                    outputExample: {outputCode: ``},
                    explanations: [
                        '`Shape` enforces a strict contract: *"If you want to be a Shape, you must know how to calculate your area."*',
                        'Using dynamic polymorphism, you can hold a `List<Shape>` filled with circles, squares, and triangles, loop through them, and call `GetArea()` safely on all of them.'
                    ]
                }
            }, {
                title: 'Interface-Based Polymorphism', definitions: [
                    'Interfaces define a pure contract (behaviors) without enforcing a shared parent-child hierarchy.',
                    'Unrelated classes can implement the same interface and be treated interchangeably.'
                ], example: {
                    codeExamples: [
                        {code: `public interface ISaveable\n{\n    void Save();\n}\n
public class UserProfile : ISaveable\n{\n    public void Save() => Console.WriteLine("Saving user profile to Database...");\n}\n
public class TextDocument : ISaveable\n{\n    public void Save() => Console.WriteLine("Saving text document to Cloud Storage...");\n}`},
                        {description: 'Usage', code: `ISaveable[] itemsToSave = [new UserProfile(), new TextDocument()];\n
foreach (var item in itemsToSave)\n{\n    item.Save(); // Executes completely different logic per item\n}`}
                    ],
                    outputExample: {outputCode: `Saving user profile to Database...\nSaving text document to Cloud Storage...`},
                    explanations: [
                        '`UserProfile` and `TextDocument` share zero lineage, but they both implement `ISaveable`.',
                        'This enables decoupling: your saving mechanism doesn\'t care *what* the object is, only that it features a `.Save()` method.'
                    ]
                }
            }
        ]
    }, {
        title: 'Method Hiding (`new` keyword)', definitions: [
            'Sometimes you want a child class to have a method with the same name as a base class method, but you don\'t want polymorphic behavior.',
            'The `new` keyword hides the base class method completely, acting as a clean break rather than an override.'
        ], example: {
            codeExamples: [
                {code: `public class Parent\n{\n    public void Greet() => Console.WriteLine("Hello from Parent");\n}\n
public class Child : Parent\n{\n    // Method Hiding\n    public new void Greet() => Console.WriteLine("Hi from Child");\n}`},
                {description: 'Usage', code: `Parent parentRef = new Child();\nparentRef.Greet(); // Outputs: "Hello from Parent" (Polymorphism bypassed!)\n
Child childRef = new Child();\nchildRef.Greet();  // Outputs: "Hi from Child"`}
            ],
            outputExample: {outputCode: `Hello from Parent\nHi from Child`},
            explanations: [
                'Unlike `override`, method hiding depends completely on the **variable type** rather than the runtime object type.',
                'When called via a `Parent` reference, the runtime doesn\'t check the child; it directly fires the parent\'s version.',
                'Use this sparingly, as it can easily confuse other developers.'
            ]
        }
    }
]

/*
*/