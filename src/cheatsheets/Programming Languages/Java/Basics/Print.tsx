import { type Components } from "../../../../components/Documentation"

export const JavaPrint: Components[] = [
    {
        title: 'Overview',
        nestedDefinition: {
            name: 'Java provides several ways to display output in the console. The most common ones are:',
            list: [
                {name: 'System.out.print();'},
                {name: 'System.out.println();'},
                {name: 'System.out.printf();'},
            ]
        },
    }, {
        title: 'System.out.print();',
        definition: [
            <span>print() displays text <strong>without moving to the next line</strong>.</span>,
            "Useful when printing multiple pieces of text on one line."
        ],
        example: {
            codeExamples: [
                {
                    description: 'Syntax',
                    code: `System.out.print(data);`
                },
                {
                    description: 'Usage',
                    code: `System.out.print("Hello ");\nSystem.out.print(" World");`
                },
            ],
            outputExample: {outputCode: `Hello World`},
            nestedExplanations: [
                {name: "System - built in Java Class"},
                {name: "out - standard output stream"},
                {name: "print - prints text on the same line"},
            ]
        },
    }, {
        title: 'System.out.println();',
        definition: [
            <span>print() displays text and then<strong>moves the cursor to the next line</strong>.</span>,
            "Most commonly used for console output."
        ],
        example: {
            codeExamples: [
                {
                    description: 'Syntax',
                    code: `System.out.println(data);`
                },
                {
                    description: 'Usage',
                    code: `System.out.println("Hello ");\nSystem.out.println(" World");`
                },
            ],
            outputExample: {
                outputCode: `Hello\nWorld`
            },
            nestedExplanation: {name: `println - automatically add a new line (\\n)`},
        },
    }, {
        title: 'System.out.printf();',
        definitions: [
            <span>printf() prints <strong>formatted output</strong> similar to C programming.</span>,
            "Most commonly used for console output."
        ],
        example: {
            codeExamples: [
                {
                    description: 'Syntax',
                    code: `System.out.printf("format string", variables);`
                },
                {
                    description: 'Usage',
                    code: `System.out.printf("Hello %s", "Java");`
                },
            ],
            outputExample: {
                outputCode: `Hello Java`
            },
        },
    }, {
        title: "Example Usage (Student Information)",
        example: {
            codeExample: {
                code: `public class PrintExample {
    public static void main(String[] args) {

        String name = "John";
        int age = 20;
        double grade = 97.456;

        System.out.println("Student Information");

        System.out.print("Name: ");
        System.out.println(name);

        System.out.printf("Age: %d\\n", age);

        System.out.printf("Grade: %.2f\\n", grade);
    }
}`
            },
            outputExample: {
                outputCode: `Student Information
Name: John
Age: 20
Grade: 97.46`
            }
        }
    }, 
]