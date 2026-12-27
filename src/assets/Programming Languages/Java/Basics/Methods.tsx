import { type Components } from "../../../../components/Documentation"

export const JavaMethods: Components[] = [
    {
        title: 'What is Methods in Java?',
        definitions: [
            <span>A method in Java is a block of code that performs a specific task and can be reused multiple times. </span>,
            <span>It can take input (parameters), do some processing, and optionally return a result.</span>
        ],
        example: {
            syntax: {
                codeSyntax: `modifier returnType methodName() {\n    // method body\n}`,
                explanations: [
                    <span><strong>modifier</strong> - public, private, etc. (access level)</span>,
                    <span><strong>returnType</strong> - type of value returned (void if nothing is returned)</span>,
                    <span><strong>methodName</strong> - should follow camelCase convention</span>,
                    <span><strong>method body</strong> - code that runs when called</span>,
                ]
            },
            description: 'Example of Method',
            codeExamples: [
                {description: '1. Creating a Method', code: `static void greet() {\n    System.out.println("This is a method");\n}`}, 
                {description: '2. Calling a Method',  code: `public static void main(String[] args) {\n    greet(); // Calling a method\n}`,}, 
            ], 
            outputExample: {outputCode: 'This is a method'},
            explanations: [`Static methods can be called without creating an object.`, `Non-static methods require an object.`]
        },
    }, {
        title: 'Methods with Parameters and Arguments',
        definitions: [
            <span><strong>Parameter</strong> - variable in method definition.</span>,
            <span><strong>Argument</strong> - value passed when calling the method.</span>
        ],
        example: {
            syntax: {codeSyntax: `modifier returnType methodName(parameters) {\n    // method body\n}`, explanations: [<span><strong>parameters</strong> - optional input values</span>]},
            codeExample: {
                description: 'Usage',
                code: `public static void greet(String name) {\n    System.out.println("Hello, " + name);\n}\n\npublic static void main(String[] args) {\n    greet("Alice");\n}`
            }, 
            outputExample: {outputCode: 'Hello, Alice'},
            explanations: [
                `Parameters act as variables inside the method.`,
                `You must pass matching types when calling.`
            ]
        }
    }, {
        title: 'Return Values',
        definition: 'A method can send a value back using return. ',
        example: {
            codeExample: {code: `public static int square(int number) {\n    return number * number;\n}\n\npublic static void main(String[] args) {\n    System.out.println(square(10)); // 100\n}`}, 
            outputExample: {outputCode: '100'},
            explanations: [`return exits the method and sends back the value.`, `The return type must match the method’s declared return type.`],
        },
        table: {
            equalWidth: true, th: ['Return Type', 'Description', 'Example'],
            td: [
                ['void', 'No return value', 'void show() { }'],
                ['int', 'Returns an integer', 'int getNumber() { }'],
                ['double', 'Returns a decimal number', 'double getPi() { }'],
                ['String', 'Returns a string', 'String greet() { }'],
                ['boolean', 'Returns true/false', 'boolean isEven(int x) { }'],
            ]
        }
    }, {
        title: 'Method Overloading',
        definition: <span>Two or more methods with the same name but <strong>different parameter lists</strong>.</span>,
        example: {
            codeExample: {
                code: `public int add(int a, int b) {\n    return a + b;\n}\n\npublic double add(double a, double b) {\n    return a + b;\n}\n
public static void main(String[] args) {\n    System.out.println(add(2, 8));\n    System.out.println(add(2.0, 8.0));\n}`
            }, outputExample: {outputCode: '10\n10.0'},
            explanations: [
                `Differentiated by number or type of parameters.`,
                `Return type alone cannot differentiate overloaded methods.`
            ]
        }
    }, {
        title: 'Pass by Value',
        definition: 'Java passes method arguments by value, meaning a copy of the variable is passed.',
        example: {
            codeExample: {
                code: `public static void changeValue(int num) {\n    num = 10;\n}\n
public static void main(String[] args) {\n    int x = 5;\n    changeValue(x);\n    System.out.println(x); // Still 5\n}`
            }, explanations: [
                `Changes inside the method do not affect the original primitive variable.`,
                `For objects, the reference is copied, so object fields can change.`
            ]
        }
    }, {
        title: 'Static vs. Instance Methods',
        lists: [
            {
                title: 'Static Methods',
                definition: `belong to the class, can be called without creating an object.`,
                example: {
                    codeExample: {
                        code: `public class Example {\n    static void staticMethod() {\n        System.out.println("Static method");\n    }\n
    public static void main(String[] args) {\n        staticMethod();            // No object needed\n        Example.staticMethod();    // Calls a Class Name\n    }\n}`
                    }
                }
            }, {
                title: 'Instance Methods',
                definition: `belong to objects, require object creation.`,
                example: {
                    codeExample: {
                            code: `public class Example {\n    public void instanceMethod() {\n        System.out.println("Instance method");\n    }\n
    public static void main(String[] args) {\n        Example obj = new Example();\n        obj.instanceMethod();      // Needs object\n    }\n}`
                    }
                }
            }
        ]
    }, {
        title: 'Recursion',
        definition: 'It is a method that calls itself.',
        example: {
            isTwoCols: true,
            codeExample: {
                code: `public int factorial(int n) {\n    if (n == 0) return 1;\n    return n * factorial(n - 1);\n}\n
public static void main(String[] args) {\n    System.out.println(factorial(6));\n}`
            }, outputExample: {outputCode: '720'},
            explanation: `A Method factorial calls if statement, if returns true, it returns itself`
        }
    }, {
        title: 'Varargs (Variable Arguments)',
        definition: 'Allows passing a variable number of arguments to a method.',
        example: {
            codeExample: {
                code: `public static int sum(int... numbers) {\n    int total = 0;\n    for (int n : numbers) total += n;\n    return total;
}\n\npublic static void main(String[] args) {\n    System.out.println(sum(1, 2, 3)); // 6\n}`
            },
            explanations: [
                `Treated as an array inside the method.`,
                `Must be the last parameter in the method.`
            ]
        }
    }
]