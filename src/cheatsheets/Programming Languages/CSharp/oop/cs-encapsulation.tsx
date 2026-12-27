import { type Components } from "../../../../components/Documentation"

export const CSEncapsulation: Components[] = [
    {
        title: 'What is Encapsulation?', definitions: [
            'Encapsulation is one of the four core pillars of Object-Oriented Programming (OOP). ',
            'It is the practice of wrapping data (fields) and code (methods/properties) together into a single unit (a class) and restricting direct access to some of the object\'s components.',
            'Think of encapsulation as a protective shield that prevents external code from arbitrarily modifying an object\'s internal state.',
            'Instead, the object controls its own data through a public interface.'
        ]
    }, {
        title: 'Access Modifiers (The Foundation)', definitions: [
            'Access modifiers are keywords used to define the visibility and accessibility of classes, fields, methods, and properties.',
            'They are the primary tools used to enforce encapsulation.',
            <>The most common modifiers are:<ul>
                <li><strong>private</strong> - Accessible only within the same class. (The default for class members).</li>
                <li><strong>public</strong> - Accessible from any code in the project.</li>
                <li><strong>protected</strong> - Accessible within the same class and by derived (child) classes.</li>
                <li><strong>internal</strong> - Accessible only within the same assembly (project).</li>
            </ul></>
        ], example: {
            codeExample: {code: `public class BankAccount\n{\n    // Hidden from the outside world\n    private double balance;\n
    // Open to the outside world\n    public void Deposit(double amount)\n    {
        if (amount > 0)\n        {\n            balance += amount;\n        }\n    }\n}`},
            explanations: [
                'The `balance` field is marked `private`. If external code tries to run `account.balance = -5000;`, the compiler will throw an error and stop them.',
                'The `Deposit` method is `public`, acting as a controlled gateway. It ensures that the internal state (`balance`) can only be modified if the input passes the validation rule (`amount > 0`).'
            ]
        }
    }, {
        title: 'Properties (Getters and Setters)', definitions: [
            'In C#, Properties are an elegant extension of class fields.',
            'They look like fields to external code, but internally they contain executable blocks of code called **accessors** (`get` and `set`).',
            'This allows a class to expose a public interface while hiding its internal implementation and validation logic.'
        ], example: {
            codeExamples: [
                {code: `public class User\n{\n    private int _age; // Private backing field\n\n    public int Age\n    {\n        get { return _age; }\n        set \n        { 
            // 'value' is a built-in keyword representing the incoming data\n            if (value >= 0 && value <= 120)\n            {\n                _age = value;\n            }
            else\n            {\n                Console.WriteLine("Please enter a valid age.");\n            }\n        }\n    }\n}`},
                {description: 'Usage', code: `User user = new User();\n\nuser.Age = 25;               // Calls the 'set' accessor\nConsole.WriteLine(user.Age); // Calls the 'get' accessor`}
            ],
            outputExample: {outputCode: `25`}, explanations: [
                '`_age` is the private backing field that actually stores the data.',
                'The `Age` property wraps around `_age`.',
                'When someone tries to assign a value to `user.Age`, the `set` block intercepts it.',
                'It uses the implicit variable `value` to validate the incoming data before saving it to `_age`, preventing corrupt data (like an age of -5 or 999) from entering the system.'
            ]
        }
    }, {
        title: 'Auto-Implemented Properties', definitions: [
            'When you don\'t need complex validation or logic inside your property, writing a backing field manually becomes tedious.',
            <><strong>Auto-implemented properties</strong> allow you to write clean, concise properties.</>,
            'The C# compiler automatically creates a hidden, private backing field behind the scenes for you.'
        ], example: {
            codeExamples: [
                {code: `public class Employee\n{\n    // Auto-implemented properties\n    public string Name { get; set; }\n    public string Role { get; set; }\n}`},
                {description: 'Usage', code: `Employee emp = new Employee();\nemp.Name = "Alice";\n\nConsole.WriteLine(emp.Name);`}
            ],
            outputExample: {outputCode: `Alice`}, explanations: [
                '`public string Name { get; set; }` instructs the compiler to generate a private field like `private string _name;` and map the `get` and `set` to it automatically.',
                'This keeps your code **clean and readable** while maintaining encapsulation.',
                'If you ever need to add validation logic to `Name` in the future, you can easily change it to a full property without breaking any external code that uses your class.'
            ]
        }
    }, {
        title: 'Read-Only (Getter-Only) Encapsulation', definitions: [
            'Sometimes you want data to be readable by the outside world but completely immutable (unchangeable) once the object is created.',
            'You can achieve this by creating a property with only a `get` accessor, omitting the `set` accessor entirely.'
        ], example: {
            codeExamples: [
                {code: `public class Student\n{\n    // Read-only auto-implemented property\n    public string IdNumber { get; }\n
    // Constructor to initialize the read-only property\n    public Student(string idNumber)\n    {\n        IdNumber = idNumber;\n    }\n}`},
                {description: 'Usage', code: `Student student = new Student("STU-9482");\nConsole.WriteLine(student.IdNumber); // Works fine\n
// ERROR: Property or indexer cannot be assigned to -- it is read only\n// student.IdNumber = "STU-0000";`}
            ],
            outputExample: {outputCode: `STU-9482`}, explanations: [
                'Because `IdNumber` lacks a `set` accessor, its value can *only* be assigned inside the class\'s constructor during object creation.',
                'Once initialized, external code can read `IdNumber`, but any attempt to alter it will fail at compile time. ',
                'This protects critical identifier data from accidental tampering.'
            ]
        }
    }, {
        title: 'Init-Only Setters (`init` Keyword)', definitions: [
            'Introduced in C# 9, the `init` accessor behaves exactly like a `set` accessor, with one major twist: the property can *only* be assigned a value during object creation (either inside the constructor or via an **Object Initializer**).',
            'After the object is initialized, it becomes strictly read-only.'
        ], example: {
            codeExamples: [
                {code: `public class Product\n{\n    public string Sku { get; init; }\n    public double Price { get; set; }\n}`},
                {description: 'Usage', code: `Product item = new Product\n{\n    Sku = "PROD-123", // Allowed during object initialization\n    Price = 19.99\n};\n
// Modifying later
item.Price = 14.99;   // Allowed: 'set' is flexible\nConsole.WriteLine(item.Price);\n\n// ERROR: Init-only property can only be assigned during initialization\n// item.Sku = "PROD-999";`}
            ],
            outputExample: {outputCode: `14.99`}, explanations: [
                'The `init` keyword gives you the flexibility of object initializer syntax (`new Product { Sku = "..." }`) while preserving the strict data security of a read-only property.',
                'It ensures that immutable properties like a product\'s SKU or an database ID cannot be altered later in the application lifecycle.'
            ]
        }
    }, {
        title: 'Granular Access Rules (Mixed Modifiers)', definitions: [
            'C# allows you to apply different access modifiers to the `get` and `set` accessors of a single property.',
            'This is highly useful when you want to allow anyone to read a property, but restrict modification rights strictly to the class itself or its children.'
        ], example: {
            codeExamples: [
                {code: `public class GameCharacter\n{\n    public string Name { get; set; }\n
    // Public to read, private to modify\n    public int Health { get; private set; }\n
    public GameCharacter(string name)\n    {\n        Name = name;\n        Health = 100; // Allowed internally\n    }\n
    public void TakeDamage(int damage)\n    {\n        Health -= damage; // Allowed internally\n        if (Health < 0) Health = 0;\n    }\n}`},
                {description: 'Usage', code: `GameCharacter hero = new GameCharacter("Cloud");\nConsole.WriteLine(hero.Health); // 100 (Allowed)\n
// hero.Health = 150;           // ERROR: The setter is inaccessible\nhero.TakeDamage(20);            // Health updates safely to 80 via the internal method`}
            ],
            outputExample: {outputCode: `100`}, explanations: [
                'By writing `public int Health { get; private set; }`, you establish a split-security layer.',
                'The `get` remains `public`, meaning any UI component or logging system can check the character\'s health.',
                'The `set` is downgraded to `private`. External code cannot manually set `Health = 99999;`.',
                'It forces developers to route all health updates through authorized business logic methods like `TakeDamage()`.'
            ]
        }
    }
]