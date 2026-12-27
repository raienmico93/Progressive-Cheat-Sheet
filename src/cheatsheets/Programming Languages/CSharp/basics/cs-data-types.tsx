import { type Components } from "../../../../components/Documentation"

export const CSDataTypes: Components[] = [
    {
        title: 'What is Data Types?',
        definition: 'data types are categorized into Value Types (which store data directly on the stack) and Reference Types (which store a reference to the data\'s location on the heap).'
    }, {
        title: 'Primitive Types',
        lists: [
            {
                title: 'byte',
                definitions: ['Represents an 8-bit unsigned integer.', 'Range: \(0\) to \(255\)'],
                example: {codeExample: {code: `byte age = 255;`}, explanation: 'Uses 1 byte of memory. Ideal for values that you know will never be negative and won\'t exceed 255, such as RGBA color values.'}
            }, {
                title: 'sbyte',
                definitions: ['Represents an 8-bit signed integer.', 'Range: \(-128\) to \(127\)'],
                example: {codeExample: {code: `sbyte temperature = -15;`}, explanation: 'Uses 1 byte of memory. Used when you need a very small integer that can represent both positive and negative values.'}
            }, {
                title: 'short',
                definitions: ['Represents a 16-bit signed integer.', 'Range: \(-32,768\) to \(32,767\)'],
                example: {codeExample: {code: `short year = 2026;`}, explanation: 'Uses 2 bytes. Useful for memory optimization in constrained environments when handling numbers that fit within this range.'}
            }, {
                title: 'ushort',
                definitions: ['Represents a 16-bit unsigned integer.', 'Range: \(0\) to \(65,535\)'],
                example: {codeExample: {code: `ushort maxUsers = 60000;`}, explanation: 'Uses 2 bytes. Like short, but doesn\'t support negative numbers, thereby doubling the positive limit.'}
            }, {
                title: 'int',
                definitions: ['Represents a 32-bit signed integer.', 'Range: \(-2,147,483,648\) to \(2,147,483,647\)'],
                example: {codeExample: {code: `int score = 1500;`}, explanation: 'Uses 4 bytes. This is the most commonly used integer type in C# for general whole-number calculations.'}
            }, {
                title: 'uint',
                definitions: ['Represents a 32-bit unsigned integer.', 'Range: \(0\) to \(4,294,967,295\)'],
                example: {codeExample: {code: `uint id = 3912345678U;`}, explanation: 'Uses 4 bytes. Used for non-negative values that need to exceed the positive capacity of a standard int.'}
            }, {
                title: 'long',
                definitions: ['Represents a 64-bit signed integer.', 'Range: \(-9,223,372,036,854,775,808\) to \(9,223,372,036,854,775,807\)'],
                example: {codeExample: {code: `long population = 8000000000L;`}, explanation: 'Uses 8 bytes. Reserved for massive numbers that easily overflow standard int limits, like global counts or timestamp tracking.'}
            }, {
                title: 'ulong',
                definitions: ['Represents a 64-bit unsigned integer.', 'Range: \(0\) to \(18,446,744,073,709,551,615\)'],
                example: {codeExample: {code: `ulong serialCode = 18446744073709UL;`}, explanation: 'Uses 8 bytes. Used for incredibly large positive numbers.'}
            }, {
                title: 'float',
                definitions: ['Represents a single-precision 32-bit floating-point number.', <>Range: ±1.5 x 10<sup>-45</sup> to ±3.4 x 10<sup>38</sup> (~6–7 decimal digits of precision)</>],
                example: {codeExample: {code: `float pi = 3.14F;`}, explanation: 'Uses 4 bytes. Often used in game development and 3D graphics (e.g., Unity engine coordinates) where performance matters more than extreme mathematical precision.'}
            }, {
                title: 'double',
                definitions: ['Represents a double-precision 64-bit floating-point number.', <>Range: ±5.0 x 10<sup>324</sup> to ±1.7 x 10<sup>308</sup> (~15–16 decimal digits of precision)</>],
                example: {codeExample: {code: `double preciseValue = 3.14159265359;`}, explanation: 'Uses 8 bytes. This is the default type for fractional numbers in C#.'}
            }, {
                title: 'decimal',
                definitions: ['Represents a 128-bit precise decimal type.', <>Range: 1.0 x 10<sup>-28</sup> to 7.9 x 10<sup>28</sup> (28–29 significant digits)</>],
                example: {codeExample: {code: `decimal price = 19.99M;`}, explanation: 'Uses 16 bytes. Unlike float and double, decimal eliminates rounding errors. It is the gold standard for financial, currency, and accounting calculations.'}
            }, {
                title: 'bool',
                definitions: ['Represents a true or false logical value.', 'Range: true or false'],
                example: {codeExample: {code: `bool isReady = true;`}, explanation: 'Uses 1 byte. Used extensively in logical evaluations, conditional statements (if), and program states.'}
            }, {
                title: 'char',
                definitions: ['Represents a single 16-bit Unicode character.', `Range: Any valid single character from '\\u0000' to '\\uffff' (Represented within single quotes ' ')`],
                example: {codeExample: {code: `char grade = 'A';`}, explanation: 'Uses 2 bytes. Stores one literal symbol, letter, or punctuation mark.'}
            },
        ]
    }, {
        title: 'Reference Types',
        definitions: [
            `The Reference types store a reference (memory address) to the actual data object rather than holding the data directly. `,
            `They are allocated on the managed heap. `,
            `When you assign one reference type variable to another, they both point to the same object in memory.`
        ],
        lists: [
            {
                title: 'class',
                definition: 'A blueprint for creating objects that defines properties (data) and methods (behavior).',
                example: {codeExample: {code: `public class Person
{
    public string Name;
    public void Greet() => Console.WriteLine($"Hello, I'm {Name}");
}

Person p1 = new Person { Name = "Alice" };
Person p2 = p1;    // p2 points to the exact same object as p1
p2.Name = "Bob";   // Changes p1.Name as well`}, explanation: 'Person is a reference type. Assigning p1 to p2 does not duplicate the object; it copies the memory address. Changing p2\'s Name modifies the underlying object on the heap.'}
            }, {
                title: 'string',
                definition: 'Represents a sequential collection of characters. Strings are immutable, meaning their values cannot be changed once created.',
                example: {codeExample: {code: `string greeting = "Hello";
string message = greeting; // message references the same string
greeting += " World";      // Creates a new string "Hello World", does not change message`}, explanation: 'Even though string is a reference type, the C# runtime treats it as immutable. Modifications create new string objects, which avoids accidental changes across variables sharing that reference.'}
            }, {
                title: 'array',
                definition: 'A contiguous block of memory that stores a fixed-size, sequential collection of elements of the same type.',
                example: {codeExample: {code: `int[] numbers = { 1, 2, 3 };
int[] copy = numbers;
copy[0] = 99; // Alters the first element in both 'numbers' and 'copy'`}, explanation: 'Since numbers is a reference type, the copy array simply points to the same underlying array block in memory. Modifying copy[0] changes the value in numbers as well.'}
            }, {
                title: 'interface',
                definition: 'A contract defining a set of related functionalities (methods, properties, etc.) that implementing classes or structs must provide.',
                example: {codeExample: {code: `public interface IAnimal
{
    void Speak();
}

public class Dog : IAnimal
{
    public void Speak() => Console.WriteLine("Woof!");
}

IAnimal myPet = new Dog(); // Interface references a Dog object
myPet.Speak();`}, explanation: 'The variable myPet is declared as the interface IAnimal, but it holds the memory reference of the concrete Dog object implementing that interface.'}
            }, {
                title: 'delegate',
                definition: 'A type-safe function pointer that holds a reference to a method with a specific parameter list and return type.',
                example: {codeExample: {code: `public delegate void Notify(string message);

public static void ShowMessage(string msg) => Console.WriteLine(msg);

Notify del = ShowMessage; // Delegate references the method
del("Hello from the delegate!");`}, explanation: 'Delegates allow you to treat methods as objects. The variable del stores a reference to ShowMessage, allowing you to execute the method through the delegate variable.'}
            }, {
                title: 'record',
                definition: 'A reference type that provides built-in functionality for encapsulation, immutability, and value-based equality (rather than reference-based equality).',
                example: {codeExample: {code: `public record Point(int X, int Y);

Point p1 = new Point(5, 10);
Point p2 = new Point(5, 10);
bool areEqual = (p1 == p2); // Evaluates to 'true' (value equality)`}, explanation: 'Even though records are reference types, (p1 == p2) evaluates to true because records are designed to compare the actual data they contain, unlike standard classes.'}
            },
        ]
    }
]
