import { type Components } from "../../../../components/Documentation"

export const JavaSyntax: Components[] = [
    {
        title: 'Basic Program Structure',
        definitions: [
            'A Java program follows a specific structure. ',
            'Every Java program must contain a class, and execution starts from the main method.',
        ],
        example: {
            description: 'Every Java program starts from a class and execution begins in the main() method.',
            codeExample: {
                description: 'Main.java',
                code: `public class Main {
    public static void main(String[] args) {
        System.out.print('This is Java Programming Language');
    }
}`
            }, 
            outputExample: {outputCode: `This is Java Programming Language`}
        },
    }, {
        title: 'Components',
        table: {
            th: ['Component', 'Description'],
            td: [
                ['public', 'Access Modifier'],
                ['class', 'Defines a Class'],
                ['Main', 'Class Name'],
                ['public static void main(String[] args)', 'Entry Point'],
                ['System.out.print()', 'Print Output to console']
            ]
        }
    }
]