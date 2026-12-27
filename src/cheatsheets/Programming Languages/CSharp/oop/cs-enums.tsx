import { type Components } from "../../../../components/Documentation"

export const CSEnums: Components[] = [
    {
        title: 'What is Enums?', definitions: [
            'C# Enums (Enumerations) are value types that define a set of named integer constants.',
            'They make code significantly more readable, maintainable, and type-safe by replacing confusing "magic numbers" with descriptive words.'
        ]
    }, {
        title: 'The Basic Enum', definitions: [
            'The standard enum. If you don\'t specify any underlying numeric values, C# automatically assigns the first item 0, the second 1, and increments by 1 for each subsequent item.',
            'By default, the underlying type is an int.'
        ], example: {
            codeExample: {
                code: `using System;\n\npublic enum OrderStatus\n{\n    Pending,    // 0\n    Processing, // 1\n    Shipped,    // 2\n    Delivered   // 3\n}\n
public class HelloWorld\n{\n    public static void Main(string[] args)\n    {
        OrderStatus currentStatus = OrderStatus.Processing;\n        Console.WriteLine(currentStatus); // Outputs: Processing\n    }\n}`
            }, outputExample: {outputCode: `Processing`},
            explanations: [
                '`enum OrderStatus` creates a new type. You can now use `OrderStatus` just like you would use `string` or `int` for method parameters or variables.',
                'Under the hood, `OrderStatus.Processing` is safely stored as the integer `1`, but your code remains highly readable.'
            ]
        }
    }, {
        title: 'Enums with Explicit Values', definitions: [
            'You can manually assign custom integer values to any or all enum members.',
            'If you only assign a value to the first item, the subsequent items will auto-increment from that starting number.'
        ], example: {
            codeExample: {
                code: `using System;\n\npublic enum HttpStatusCode\n{\n    Ok = 200,\n    Created = 201,\n    BadRequest = 400,\n    Unauthorized = 401,\n    InternalError = 500\n}\n
public class HelloWorld\n{\n    public static void Main(string[] args)\n    {\n        int codeValue = (int)HttpStatusCode.BadRequest;\n        Console.WriteLine(codeValue); // Outputs: 400\n    }\n}`
            }, outputExample: {outputCode: `400`},
            explanations: [
                'Explicit values are perfect when matching values with external systems, legacy databases, or HTTP status codes.',
                'To get the raw number back out of the enum, you perform an explicit cast: `(int)HttpStatusCode.BadRequest`.'
            ]
        }
    }, {
        title: 'Custom Underlying Types', definitions: [
            'By default, enums use `int` (4 bytes).',
            'However, you can change the underlying type to any integral numeric type: `byte`, `sbyte`, `short`, `ushort`, `int`, `uint`, `long`, or `ulong`.'
        ], example: {
            codeExample: {
                code: `using System;\n\npublic enum NetworkPacketType : byte\n{\n    Handshake = 1,\n    Data = 2,\n    Heartbeat = 3\n}\n
public class HelloWorld\n{\n    public static void Main(string[] args)\n    {
        NetworkPacketType packet = NetworkPacketType.Heartbeat;\n        Console.WriteLine(packet); // Outputs: 400\n    }\n}`
            }, outputExample: {outputCode: `Heartbeat`},
            explanations: [
                'Declaring `: byte` forces C# to store each enum value using only 1 byte of memory instead of 4.',
                'This is incredibly useful for high-performance scenarios, memory-constrained applications (IoT), or network protocols where every byte counts.'
            ]
        }
    }, {
        title: 'Flags Enum (Bitwise Combinations)', definitions: [
            'An enum decorated with the `[Flags]` attribute, where each member is assigned a power-of-two value (`1`, `2`, `4`, `8`, etc.).',
            'This allows a single enum variable to hold *multiple* states simultaneously using bitwise math.'
        ], example: {
            codeExample: {
                code: `using System;\n\n[Flags]\npublic enum UserPermissions\n{\n    None = 0,\n    Read = 1,     // 0001\n    Write = 2,    // 0010\n    Delete = 4,   // 0100\n    Admin = 8     // 1000\n}\n
public class HelloWorld\n{\n    public static void Main(string[] args)\n    {
        // Usage: Combining flags using the bitwise OR (|) operator\n        UserPermissions editorAuth = UserPermissions.Read | UserPermissions.Write;\n
        // Checking flags using HasFlag()\n        bool canWrite = editorAuth.HasFlag(UserPermissions.Write);\n        Console.WriteLine(editorAuth); // Outputs: Read, Write\n    }\n}`
            },
            outputExample: {outputCode: `Read, Write`}, explanations: [
                'The `[Flags]` attribute changes how `.ToString()` behaves. Instead of printing a raw number, it prints a comma-separated list of your active flags (e.g., `"Read, Write"`).',
                'Values *must* be powers of two so their binary representations do not overlap. This ensures bitwise operations like `|` (combine) and methods like `.HasFlag()` yield accurate results.'
            ]
        }
    }, {
        title: 'Parsing and Conversions', definition: 'Methods used to switch back and forth between strings, numbers, and actual Enum instances safely.',
        example: {
            codeExamples: [
                {description: 'String to Enum (Parsing)', code: `string input = "Shipped";\nif (Enum.TryParse(input, out OrderStatus status))\n{\n    Console.WriteLine($"Successfully parsed: {status}");\n}`},
                {description: 'Integer to Enum (Casting)', code: `int databaseValue = 3;\nOrderStatus rawStatus = (OrderStatus)databaseValue;`},
                {description: 'Validation', code: `bool isValid = Enum.IsDefined(typeof(OrderStatus), 99); // Returns false`},
            ],
            explanations: [
                '`Enum.TryParse<T>` safely attempts to turn a string into an enum member without throwing an exception if the text is invalid.',
                'Turning an integer into an enum requires a simple cast: `(OrderStatus)databaseValue`.',
                'Warning: C# will happily let you cast *any* integer into your enum type, even if no matching label exists (e.g., `(OrderStatus)99`). Use `Enum.IsDefined` to protect your logic from bad data.'
            ]
        }
    }, {
        title: 'Enums in Switch Expressions', definition: 'Enums pair beautifully with C# switch expressions to handle application flow cleanly, safely, and exhaustively.', example: {
            codeExample: {
                code: `using System;\n\npublic enum MembershipType { Free, Premium, VIP }\n
public class DiscountCalculator\n{\n    public double GetDiscountMultiplier(MembershipType membership) => membership switch\n    {
        MembershipType.Free => 1.0,\n        MembershipType.Premium => 0.85, // 15% off\n        MembershipType.VIP => 0.70,     // 30% off
        _ => throw new ArgumentOutOfRangeException(nameof(membership), "Unknown membership tier")\n    };\n}\n
public class Program\n{\n    public static void Main(string[] args) \n    {\n        DiscountCalculator discountCalc = new DiscountCalculator();\n
        double premiumPrice = 100 * discountCalc.GetDiscountMultiplier(MembershipType.Premium);\n        Console.WriteLine($"Premium Price: $\{premiumPrice}");\n    }\n}`
            },
            outputExample: {outputCode: `Premium Price: $85`}, explanations: [
                'Switch expressions act as a compact, readable alternative to traditional bulky `switch` statements.',
                'The discard pattern `_` acts as a catch-all safety net. If someone adds a new `MembershipType` later and forgets to update this method, the code will fail gracefully with an exception rather than introducing silent bugs.'
            ]
        }
    }
]

/*
* 
* 
*/