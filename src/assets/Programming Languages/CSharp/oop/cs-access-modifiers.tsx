import { type Components } from "../../../../components/Documentation"

export const CSAccessModifiers: Components[] = [
    {
        title: 'What is Access Modifers?', definitions: [
            'Access modifiers define the visibility and scope of your classes, methods, and properties.',
            'They control which parts of your code (or external programs) can touch your data, keeping your codebase secure and properly encapsulated.'
        ]
    }, {
        title: 'public', definition: 'The member can be accessed by any other code in the same assembly or another assembly that references it.', example: {
            codeExample: {
                code: `public class BankAccount\n{\n    // Anyone can read or modify this variable\n    public string AccountHolderName; \n
    public void DisplayInfo()\n    {\n        Console.WriteLine($"Account Holder: {AccountHolderName}");\n    }\n}`
            }, explanations: [
                'If you instantiate `BankAccount` in a completely different project or class, you can freely read or overwrite `AccountHolderName` and call `DisplayInfo()`.',
                'Use this for your API\'s main entry points.'
            ]
        }
    }, {
        title: 'private', definition: <>The member is accessible <strong>only</strong> within the body of the class or the struct in which it is declared.</>, example: {
            codeExample: {
                code: `public class BankAccount\n{
    // Accessible ONLY inside this BankAccount class\n    private decimal _balance; \n
    public void Deposit(decimal amount)\n    {\n        if (amount > 0)\n        {\n            _balance += amount; // Allowed: inside the class\n        }\n    }\n}`
            }, explanations: [
                'If you try to do `myAccount._balance = 5000;` from your `Program.cs` file, the compiler will throw an error.',
                'This prevents external code from messing up your internal state.'
            ]
        }
    }, {
        title: 'protected', definition: <>The member is accessible within its own class and by <strong>derived (child) class</strong> instances.</>, example: {
            codeExample: {
                code: `public class Asset\n{\n    // Accessible by Asset and any class inheriting from Asset\n    protected string SerialNumber; \n}\n
public class Laptop : Asset\n{\n    public void SetupLaptop()\n    {\n        // Allowed because Laptop inherits from Asset\n        SerialNumber = "LAP-12345"; \n    }\n}`
            }, 
            explanations: ['Outside code cannot see `SerialNumber`.' ,'However, because `Laptop` inherits from `Asset` (`: Asset`), it inherits the right to access and modify that variable.']
        }
    }, {
        title: 'internal', definition: 'The member is accessible anywhere within the **same assembly** (the same compiled `.dll` or `.exe` project), but hidden from external projects.', example: {
            codeExample: {code: `internal class DatabaseConnector\n{\n    internal void Connect()\n    {\n        Console.WriteLine("Connected to internal database.");\n    }\n}`}, explanations: [
                'If your application has a Web Project and a Core Project, and `DatabaseConnector` is defined as `internal` inside the Core Project, the Web Project won\'t even know it exists—even if it references the Core Project.',
            ]
        }
    }, {
        title: 'protected internal', definition: 'Think of this as an "OR" condition. The member is accessible by any code in the same assembly, *OR* by any derived class in another assembly.', example: {
            codeExample: {
                code: `// Assembly_A\npublic class Car\n{\n    protected internal string EngineType;\n}\n
// Assembly_B (References Assembly_A)\npublic class ElectricCar : Car\n{\n    public void Initialize()\n    {
        // Allowed because ElectricCar inherits from Car (even though it's in a different assembly)\n        EngineType = "Electric"; \n    }\n}`
            }, explanations: [
                'This is widely used in large frameworks.',
                'It allows components within the same project to cleanly talk to each other, while still giving developers who inherit from your classes in *their* projects the ability to tweak core features.'
            ]
        }
    }, {
        title: 'private protected', definition: 'Think of this as an "AND" condition. The member is accessible by derived classes, but ONLY if those derived classes are in the same assembly.', example: {
            codeExample: {
                code: `// Assembly_A\npublic class GameCharacter\n{\n    private protected int BaseHealth;\n}\n
public class Warrior : GameCharacter\n{\n    public void Buff()\n    {\n        BaseHealth += 50; // Allowed: Derived class in the SAME assembly\n    }\n}`
            }, explanations: [
                'If someone creates a new project (Assembly_B), references your project, and creates a class `Mage : GameCharacter`, that `Mage` class will **not** be able to access `BaseHealth`.',
                'It restricts inheritance privileges strictly to your own project files.'
            ]
        }
    }
]
