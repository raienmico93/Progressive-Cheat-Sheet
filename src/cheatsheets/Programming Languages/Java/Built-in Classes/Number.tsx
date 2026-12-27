import { type Components } from "../../../../components/Documentation"

export const JavaNumber: Components[] = [
    {
        title: "Java Number - Topic Overview",
        definitions: [
            "Java Number is an abstract class that serves as the superclass for all numeric wrapper classes and other numeric types, allowing them to be treated generically.",
            "The abstract class Number is the superclass of platform classes representing numeric values that are convertible to the primitive types byte, double, float, int, long, and short. It is part of the java.lang package and implements Serializable.",
            "Think of Number as a parent category for all number types in Java, like Integer, Double, and BigDecimal. It lets you write code that works with any kind of number without knowing the exact type in advance."
        ]
    },
    {
        title: "Number Class (Abstract)",
        definitions: [
            "Number is an abstract class that represents a numeric value convertible to primitive types.",
            "java.lang.Number is an abstract class that implements Serializable and is the superclass of classes BigDecimal, BigInteger, Byte, Double, Float, Integer, Long, and Short. It declares abstract methods intValue(), longValue(), floatValue(), doubleValue(), and from Java 8 also byteValue() and shortValue() as default methods.",
            "Number is like a label that says 'this object holds a numeric value'. You can't create a Number directly, but you can use it to refer to any numeric object and ask it to give you its value as an int, double, etc."
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: "Declaration of Number class (simplified from Java source)",
                            code: `public abstract class Number implements java.io.Serializable {
    public abstract int intValue();
    public abstract long longValue();
    public abstract float floatValue();
    public abstract double doubleValue();
    public byte byteValue() {
        return (byte) intValue();
    }
    public short shortValue() {
        return (short) intValue();
    }
}`,
                            explanations: [
                                "The class is declared abstract, so it cannot be instantiated.",
                                "It implements Serializable to allow serialization of numeric objects.",
                                "Four abstract methods must be implemented by concrete subclasses: intValue(), longValue(), floatValue(), doubleValue().",
                                "byteValue() and shortValue() are default methods that convert from intValue(), reducing implementation burden.",
                                "The abstract methods ensure every Number subclass can convert to the corresponding primitive type."
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: "Using Number as a polymorphic reference to hold different numeric types and retrieve values.",
                        codeExample: {
                            code: `import java.util.ArrayList;
import java.util.List;

public class NumberDemo {
    public static void main(String[] args) {
        List<Number> numbers = new ArrayList<>();
        numbers.add(100);              // Integer (autoboxing)
        numbers.add(3.14);             // Double (autoboxing)
        numbers.add(123456789012345L); // Long (autoboxing)
        numbers.add(new java.math.BigDecimal("999999999999999999999999"));

        for (Number n : numbers) {
            System.out.println("Class: " + n.getClass().getSimpleName());
            System.out.println("intValue: " + n.intValue());
            System.out.println("doubleValue: " + n.doubleValue());
            System.out.println("longValue: " + n.longValue());
            System.out.println("---");
        }
    }
}`,
                            explanations: [
                                "A List<Number> can hold any subclass of Number, demonstrating polymorphism.",
                                "Autoboxing converts primitive literals to their wrapper classes automatically.",
                                "The loop iterates over each Number and prints its concrete class name.",
                                "Conversion methods intValue(), doubleValue(), longValue() are called on each object, returning primitive values.",
                                "For BigDecimal, intValue() and longValue() may lose precision but still return a value."
                            ]
                        },
                        outputExample: {
                            outputHTML: `Class: Integer
intValue: 100
doubleValue: 100.0
longValue: 100
---
Class: Double
intValue: 3
doubleValue: 3.14
longValue: 3
---
Class: Long
intValue: -2045911175
doubleValue: 1.23456789012345E14
longValue: 123456789012345
---
Class: BigDecimal
intValue: -2147483648
doubleValue: 9.999999999999999E23
longValue: 9223372036854775807`,
                            explanations: [
                                "Integer returns exact values for all conversions.",
                                "Double to int conversion truncates the decimal part (3.14 becomes 3).",
                                "Long to int overflows, producing a different negative number because int is 32-bit while long is 64-bit.",
                                "BigDecimal exceeds int and long ranges, so intValue() and longValue() return the closest representable value (Integer.MIN_VALUE and Long.MAX_VALUE respectively).",
                                "doubleValue() for BigDecimal gives an approximate scientific notation."
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    "In a reporting system, a method accepts a List<Number> to compute the sum of various numeric fields (integers, decimals, large numbers).",
                    "A JSON library uses Number to represent any numeric value parsed from a JSON document.",
                    "A mathematical utility class uses Number references to handle both BigDecimal and primitive-based numbers generically.",
                    "In a database access layer, a column value of unknown numeric SQL type is returned as a Number object."
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: "Attempting to instantiate Number directly",
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `Number n = new Number(); // Compilation error`,
                                explanation: "Number is abstract, so it cannot be instantiated. You must use a concrete subclass."
                            },
                            {
                                description: 'Correct',
                                code: `Number n = new Integer(10); // or Number n = 10;`,
                                explanation: "Use a subclass like Integer or rely on autoboxing."
                            }
                        ]
                    },
                    {
                        description: "Assuming Number provides arithmetic methods",
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `Number a = 5;
Number b = 10;
Number sum = a + b; // Compilation error: operator + not defined for Number`,
                                explanation: "Number does not overload arithmetic operators; you must convert to a primitive first."
                            },
                            {
                                description: 'Correct',
                                code: `Number a = 5;
Number b = 10;
int sum = a.intValue() + b.intValue(); // or use doubleValue()`,
                                explanation: "Convert each Number to a primitive type, then perform arithmetic."
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    "Oracle Java Documentation - Number - https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Number.html",
                    "Java Language Specification - Number class - https://docs.oracle.com/javase/specs/jls/se17/html/jls-5.html#jls-5.1.7",
                    "Oracle Java Tutorials - Numbers and Strings - https://docs.oracle.com/javase/tutorial/java/data/numberclasses.html"
                ]
            }
        ]
    },
    {
        title: "Number Conversion Methods (intValue, longValue, floatValue, doubleValue, byteValue, shortValue)",
        definitions: [
            "Conversion methods are instance methods that return the numeric value of a Number object as a primitive type.",
            "These methods convert the internal representation of a Number subclass to the corresponding primitive type. The abstract methods intValue(), longValue(), floatValue(), doubleValue() are declared in Number and must be implemented by subclasses. byteValue() and shortValue() are default methods that cast intValue().",
            "These methods let you take an object like Integer or Double and get its value as a plain number (int, double, etc.) that you can use in calculations."
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: "Abstract method declarations in Number class",
                            code: `public abstract int intValue();
public abstract long longValue();
public abstract float floatValue();
public abstract double doubleValue();
public byte byteValue() { return (byte) intValue(); }
public short shortValue() { return (short) intValue(); }`,
                            explanations: [
                                "intValue(), longValue(), floatValue(), doubleValue() are abstract, forcing subclasses to implement them.",
                                "byteValue() and shortValue() have default implementations that cast the result of intValue(), which may cause truncation or overflow.",
                                "All methods are public and instance methods, so they can be called on any Number object.",
                                "The return types are primitive, allowing direct use in arithmetic expressions."
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: "Demonstrating conversion methods on an Integer object.",
                        codeExample: {
                            code: `Integer intObj = 42;
System.out.println("intValue: " + intObj.intValue());
System.out.println("longValue: " + intObj.longValue());
System.out.println("floatValue: " + intObj.floatValue());
System.out.println("doubleValue: " + intObj.doubleValue());
System.out.println("byteValue: " + intObj.byteValue());
System.out.println("shortValue: " + intObj.shortValue());`,
                            explanations: [
                                "Integer.intValue() returns the stored int directly.",
                                "longValue() widens the int to long without loss.",
                                "floatValue() and doubleValue() convert the int to floating-point, which is exact for this small value.",
                                "byteValue() and shortValue() return the int cast to byte and short; since 42 fits within their ranges, no loss occurs."
                            ]
                        },
                        outputExample: {
                            outputHTML: `intValue: 42
longValue: 42
floatValue: 42.0
doubleValue: 42.0
byteValue: 42
shortValue: 42`,
                            explanations: [
                                "All conversions are lossless because 42 is within the range of all primitive types.",
                                "Floating-point representations include a decimal point but no fractional part.",
                                "Casting to byte and short retains the value because 42 is within their positive ranges."
                            ]
                        }
                    },
                    {
                        description: "Showing truncation and overflow when converting a Double and a Long.",
                        codeExample: {
                            code: `Double doubleObj = 3.99;
System.out.println("Double intValue: " + doubleObj.intValue()); // truncates
System.out.println("Double byteValue: " + doubleObj.byteValue()); // 3

Long longObj = 2147483648L; // 2^31, one more than Integer.MAX_VALUE
System.out.println("Long intValue: " + longObj.intValue()); // overflow
System.out.println("Long byteValue: " + longObj.byteValue()); // 0 (due to cast chain)`,
                            explanations: [
                                "Double.intValue() truncates toward zero, so 3.99 becomes 3.",
                                "byteValue() uses intValue() then casts to byte, so 3 fits in byte.",
                                "The long value 2147483648 exceeds Integer.MAX_VALUE (2147483647), so intValue() wraps to Integer.MIN_VALUE (-2147483648).",
                                "byteValue() first calls intValue() (which gives -2147483648) and then casts that int to byte, resulting in 0 because the low 8 bits are all zero."
                            ]
                        },
                        outputExample: {
                            outputHTML: `Double intValue: 3
Double byteValue: 3
Long intValue: -2147483648
Long byteValue: 0`,
                            explanations: [
                                "Truncation removes the fractional part without rounding.",
                                "Overflow in long-to-int conversion follows two's complement wrap-around.",
                                "Byte conversion after overflow yields 0 due to bit truncation."
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    "In a financial application, converting a BigDecimal to double for display may lose precision, so intValue or longValue is used only when the value is known to be integral.",
                    "A game engine uses intValue() on Float objects to obtain grid coordinates for rendering.",
                    "A networking library reads a numeric field as a Number and uses longValue() to store it in a database.",
                    "A data analysis tool converts all numeric inputs to double via doubleValue() for uniform processing."
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: "Expecting rounding instead of truncation when converting floating-point to integer",
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `Double d = 3.99;
int i = d.intValue(); // i = 3, not 4`,
                                explanation: "intValue() truncates toward zero; it does not round. To round, use Math.round(d) which returns long."
                            },
                            {
                                description: 'Correct',
                                code: `Double d = 3.99;
int i = (int) Math.round(d); // i = 4`,
                                explanation: "Math.round() returns the nearest long, and casting to int after rounding gives the expected rounded value."
                            }
                        ]
                    },
                    {
                        description: "Ignoring overflow when converting from long to int",
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `Long l = 3000000000L; // > Integer.MAX_VALUE
int i = l.intValue(); // i = -1294967296 (wrong)`,
                                explanation: "The long value exceeds int range, causing wrap-around. Always check range before conversion."
                            },
                            {
                                description: 'Correct',
                                code: `Long l = 3000000000L;
if (l >= Integer.MIN_VALUE && l <= Integer.MAX_VALUE) {
    int i = l.intValue();
} else {
    // handle out-of-range
}`,
                                explanation: "Check whether the long fits in an int before converting, or use a larger type like long."
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    "Oracle Java Documentation - Number (conversion methods) - https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Number.html#intValue()",
                    "Java Language Specification - Narrowing Primitive Conversion - https://docs.oracle.com/javase/specs/jls/se17/html/jls-5.html#jls-5.1.3",
                    "Oracle Java Tutorials - Autoboxing and Unboxing - https://docs.oracle.com/javase/tutorial/java/data/autoboxing.html"
                ]
            }
        ]
    }
]