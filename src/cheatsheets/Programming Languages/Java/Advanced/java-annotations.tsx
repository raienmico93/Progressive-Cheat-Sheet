import { type Components } from "../../../../components/Documentation"

export const JavaAnnotations: Components[] = [
    {
        title: '',
        example: {
            codeExample: {code: ``},
            outputExample: {outputHTML: <></>}
        }
    }
]

export const JavaAtOverride: Components[] = [
    {
        title: 'What is @Override in Java?',
        definitions: [
            <span>@Override is an annotation in Java used to indicate that a method is intended to 
            <strong> override a method from a superclass or implement a method from an interface</strong>.</span>,
            <span>It ensures a method correctly overrides a method from its superclass or interface.</span>
        ],
        example: {
            codeExample: {code: `class Animal {\n    void sound() {\n        System.out.println("Animal sound");\n    }\n}\n
class Dog extends Animal {\n    @Override\n    void sound() {\n        System.out.println("Dog barks");\n    }\n}\n
public class Main {\n    public static void main(String[] args) {
        Animal a = new Animal();
        a.sound();

        Dog d = new Dog();
        d.sound();
    }\n}`, explanation: `Dog overrides sound() from Animal`},
            outputExample: {outputCode: `Animal sound\nDog barks`,},
            nestedExplanation: {
                name: `@Override ensures:`,
                list: [{name: `Method name is correct`}, 
                    {name: `Parameters match`}, 
                    {name: `Signature is valid`}]
            }
        }
    }, {
        title: 'Without @Override (Common Bug)',
        example: {
            codeExample: {
                code: `class Animal {\n    void sound() {}\n}\n\nclass Dog extends Animal {\n    void sounds() {} // ❌ typo\n}`
            },explanations: [
                `No error`, `Method is not overriding, just a new method`
            ]
        }
    }, {
        title: 'With @Override (Fix)',
        example: {
            codeExample: {
                code: `class Animal {\n    void sound() {}\n}\n\nclass Dog extends Animal {\n    @Override\n    void sounds() {} // ❌ COMPILE ERROR\n}`
            },explanation: `Compiler catches mistake immediately`
        }
    }, {
        title: 'Works with Interfaces',
        
        example: {
            codeExample: {
                code: `interface Animal {\n    void sound();\n}\n\nclass Cat implements Animal {\n    @Override\n    public void sound() {\n        System.out.println("Meow");\n    }\n}`
            }, explanation: [
            `Used when implementing interface methods`,
            `Ensures method matches interface contract`
        ],
        }
    }, {
        title: 'Rules for Using @Override',
        definitions: [
            `Must match method signature`,
            `Must be inherited method`,
            `Cannot be used on new methods`,
            `Optional but recommended`
        ]
    }
]
