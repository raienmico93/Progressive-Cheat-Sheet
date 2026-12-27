import { type Components } from "../../../../components/Documentation"

export const CSClassesAndObjects: Components[] = [
    {
        title: 'What is Class?', definitions: [
            'A user-defined reference type that acts as a blueprint or template for creating objects.',
            'It groups related data (fields, properties) and behaviors (methods) together.'
        ],
        example: {
            codeExample: {code: `public class BankAccount\n{
    public string Owner;\n    public decimal Balance;\n\n    public void Deposit(decimal amount)\n    {\n        Balance += amount;\n    }\n}`},
            explanations: [
                'The BankAccount class specifies that every bank account will have an Owner name and a Balance.',
                'It also defines a shared action called Deposit to increase the balance.',
                ' No memory is allocated for data until an object is created from this class.'
            ]
        }
    }, {
        title: 'What is Object?', definitions: [
            'A concrete instance of a class allocated in memory.',
            'Objects possess state (data) and behavior (actions) governed by their blueprint class.'
        ],
        example: {
            codeExample: {code: `public class HelloWorld\n{
    public static void Main(string[] args)\n    {
        BankAccount myAccount = new BankAccount();\n    }\n}`},
            explanations: [
                'The new keyword instantiates a unique object named myAccount based on the BankAccount template.',
                'It allocates memory on the heap and populates individual state variables (Owner and Balance) specific to this copy.',
            ]
        }
    }, {
        title: 'Assigning Values to Objects', definitions: [
            'The process of providing data to an object\'s variables.','Values are stored inside the object using the assignment operator (=).'
        ], example: {
            codeExample: {code: `public class HelloWorld\n{
    public static void Main(string[] args)\n    {
        BankAccount myAccount = new BankAccount();\n        myAccount.Owner = "Alice";\n        myAccount.Balance = 500.00m;
        myAccount.Deposit(150.00m);\n    }\n}`},
            explanation: 'The object now stores these specific values in its allocated memory'
        }
    }, {
        title: 'Accessing Object Data', definitions: ['Retrieving the data stored inside an object.', 
            'In C#, you access the internal properties of an object using the dot (.) operator.'], example: {
            codeExample: {code: `public class HelloWorld\n{
    public static void Main(string[] args)\n    {
        BankAccount myAccount = new BankAccount();\n        myAccount.Owner = "Alice";\n        myAccount.Balance = 500.00m;
        myAccount.Deposit(150.00m);\n\n        Console.WriteLine(myAccount.Owner);\n        Console.WriteLine(myAccount.Balance);\n    }\n}`},
            outputExample: {outputCode: `Alice\n650.00`},
            explanation: ' The dot notation (s1.Name) tells the program to look inside the s1 object and retrieve the exact data assigned to the Name property.'
        }
    }, {
        title: 'Methods in Classes', definition: 'Methods are code blocks (functions) declared inside a class that define the behaviors or actions an object can perform.', example: {
            codeExample: {code: `using System;\n\nclass Student\n{\n    public string Name;\n\n    public void Display()\n    {\n        Console.WriteLine(Name);\n    }\n}\n
public class HelloWorld\n{\n    public static void Main(string[] args)\n    {\n        Student s1 = new Student();\n        s1.Name = "Nikolai";\n        s1.Display();\n    }\n}`},
            outputExample: {outputCode: `Nikolai`},
            explanations: [
                'Display() is an action the object takes.',
                'When s1.Display() is called, it uses the Name data stored within s1 and prints it to the console.'
            ]
        }
    }
]

/*
*/