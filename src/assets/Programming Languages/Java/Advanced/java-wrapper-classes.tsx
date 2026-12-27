import { type Components } from "../../../../components/Documentation"

export const JavaWrapperClasses: Components[] = [
    {
        title: 'What is Wrapper Classes?', definitions: [
            `Java wrapper classes convert primitive data types (like int, char, double) into objects.`,
            `This is essential for utilizing object-oriented features, storing data in collections like ArrayList, and unlocking built-in utility methods.`,
            `They bridge the gap between Java's primitives and its object-oriented ecosystem.`
        ]
    }, {
        title: 'The 8 Primitive Types and Their Wrappers', table: {
            equalWidth: true,
            th: ["Primitive Data Type", "Wrapper Class"],
            td: [
                ["byte", "Byte"], ["short", "Short"], ["int", "Integer"], ["long", "Long"], ["float", "Float"], ["double", "Double"], ["char", "Character"], ["boolean", "Boolean"], 
            ]
        }, lists: [
            {
                title: 'Integer Class (Wraps int)', definitions: [
                    `Object representation of a 32-bit signed integer.`,
                    `It provides methods for string parsing and radix conversions.`
                ], example: {
                    description: 'Autoboxing and parsing string data',
                    codeExample: {code: `Integer count = 10;\nint parsedCount = Integer.parseInt("250");\nSystem.out.println("Max possible value: " + Integer.MAX_VALUE);`},
                    explanations: [
                        'count automatically encapsulates the primitive value 10 into an Integer object via autoboxing.',
                        'Integer.parseInt() converts a numerical String straight into a primitive int.'
                    ]
                }
            }, {
                title: 'Double Class (Wraps double)', definitions: [
                    `Object representation of a 64-bit floating-point number.`,
                    `Includes static constants to check for mathematically undefined operations.`
                ], example: {
                    codeExample: {code: `Double price = 99.99;\nboolean checkNaN = Double.isNaN(0.0 / 0.0);\nSystem.out.println("Is Not-a-Number? " + checkNaN);`},
                    explanations: [
                        'price is instantiated as a Double object.',
                        'Double.isNaN() is a safety function checking if a calculation results in an undefined mathematical value like 0/0.3.'
                    ]
                }
            }, {
                title: 'Character Class (Wraps char)', definitions: [
                    `Object representation of a single 16-bit Unicode character.`,
                    `It offers broad utility methods to inspect symbol classifications (letters, digits, cases).`
                ], example: {
                    codeExample: {code: `Character grade = 'A';\nboolean isDigit = Character.isDigit(grade);\nchar lowerGrade = Character.toLowerCase(grade);`},
                    explanations: [
                        `The grade object holds the letter 'A'.`,
                        `isDigit() checks if the literal is a number (returning false), and toLowerCase() translates the case to 'a' safely.`
                    ]
                }
            }, {
                title: 'Boolean Class (Wraps boolean)', definitions: [`Object representation of a flag containing either true or false.`,], example: {
                    codeExample: {code: `Boolean isActive = Boolean.valueOf("true");\nif (isActive) {\n    System.out.println("Feature is enabled.");\n}`},
                    explanations: [
                        'Boolean.valueOf() parses a case-insensitive string ("true") and turns it into a Boolean object.',
                        'When used in the if condition, Java automatically unboxes isActive back to its primitive state.'
                    ]
                }
            }, {
                title: 'Long Class (Wraps long)', definitions: [`Object representation of a 64-bit signed integer used when numbers exceed standard Integer boundaries.`], example: {
                    codeExample: {code: `Long distance = 42000000L;\nString hex = Long.toHexString(distance);`},
                    explanations: [
                        'The distance object acts as an object instance containing a large integer.',
                        'Long.toHexString() cleanly transforms the raw base-10 numeric representation into a hexadecimal string profile.'
                    ]
                }
            }, {
                title: 'Float Class (Wraps float)', definitions: [`Object representation of a 32-bit single-precision floating-point number.`], example: {
                    codeExample: {code: `Float rating = 4.5f;\nint comparison = Float.compare(rating, 4.0f);`},
                    explanations: [`Float.compare() evaluates two float values, returning a positive number because 4.5f is larger than 4.0f, making object sorting trivial.`]
                }
            }, {
                title: 'Byte Class (Wraps byte)', definitions: [`Object representation of an 8-bit signed integer value ranging from -128 to 127.`], example: {
                    codeExample: {code: `Byte rawData = 120;\nbyte primitiveByte = rawData.byteValue();`},
                    explanations: [
                        'Useful for binary streams and structural I/O code blocks.',
                        'rawData.byteValue() explicitly unboxes the wrapper back to a primitive structure manually if autoboxing is bypassed.'
                    ]
                }
            }, {
                title: 'Short Class (Wraps short)', definitions: [`Object representation of a 16-bit signed integer value ranging from -32,768 to 32,767.`], example: {
                    codeExample: {code: `Short postalCode = 9021;\nString textValue = postalCode.toString();`},
                    explanations: [
                        'Saves memory in massive structures over classic integers.',
                        'toString() turns the wrapped entity directly into string data for printing and manipulation.'
                    ]
                }
            }, 
        ]
    }, {
        title: 'Real-World Example', 
        definition: 'The single biggest everyday reason developers use wrapper classes is to leverage Java Collections (like ArrayList or HashMap), because they strictly forbid primitive types.', example: {
            codeExample: {
                code: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        // ArrayList<int> list = new ArrayList<>();  <-- THIS WILL CAUSE A COMPILER ERROR
        
        ArrayList<Integer> list = new ArrayList<>(); // Works perfectly!
        
        list.add(5);  // Autoboxing: primitive 'int' 5 automatically becomes an 'Integer' object
        list.add(12); // Autoboxing
        
        int firstElement = list.get(0); // Unboxing: 'Integer' object automatically converts back to 'int'
        System.out.println("First element: " + firstElement);
    }
}`
            }
        }
    }
]
