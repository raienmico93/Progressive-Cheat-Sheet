import { type Components } from "../../../../components/Documentation"
import { codeExample, java, keyTakeways, links, output, outputExample, syntax, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable"
import { TypeCastingReference } from "../OOP/Polymorphism"

export const JavaTypeCasting: Components[] = [TDE('What is Java Type Casting?', [
    '**Java Type Casting** is the process of converting a value from one data type into another data type.',
    'It allows programmers to use a value in a different data type when performing calculations, assigning variables, or processing information.'
], {description: 'For example, a value stored as an `int` can be converted into a `double`.',
    ...codeExample(`int number = 10;\ndouble decimal = number;\n\nSystem.out.println(decimal);`),
    ...outputExample(`10.0`, [
        '`int number = 10;` declares an integer variable.',
        '`double decimal = number;` converts the integer into a double.',
        '`System.out.println()` displays the converted value.',
        'The output is `10.0` because the destination data type is `double`.'
    ])
}), TD('Types of Java Type Casting', [
    <>Java type casting is commonly divided into two main categories:<ul>
        <li>Widening Casting (Automatic Type Casting)<ul>
        <li>Automatic</li>
        <li>Smaller compatible data type to a larger data type.</li>
        <li>Example: `int` → `double`</li>
        </ul></li>
        <li>Narrowing Casting (Manual Type Casting)<ul>
        <li>Manual</li>
        <li>Larger data type to a smaller data type.</li>
        <li>Example: `double` → `int`</li>
        </ul></li>
    </ul></>
]), TDE('Widening Casting (Automatic Type Casting)', [
    'Widening Casting is the process of converting a smaller compatible primitive data type into a larger primitive data type automatically.',
    'It is also called **Implicit Type Casting** because the programmer does not need to specify the cast operator.',
    'Widening casting generally preserves the value, although some conversions to floating-point types can lose precision.', 
    // Widening conversion paths
    <><b>Widening Casting Conversion Order:</b> The following are the common widening conversions supported by Java:<ul>
        <li>byte → short → int → long → float → double</li>
        <li>char → int → long → float → double</li>
    </ul></>,
    'These arrows show permitted conversion paths, not a requirement to convert through every intermediate type.'], [{
        ...syntax(`destinationDataType varName = originalValue;`, [
        '**`destinationDataType`** - The data type into which the value will be converted.',
        '**`varName`** - The name of the variable that stores the converted value.',
        '**`=`** - Assignment operator.',
        '**`originalValue`** - The original value or variable being converted.',
        '**`;`** - Marks the end of the statement.'
        ]), description: 'Converting int to double',
        ...codeExample(java(`int number = 25;\n\t\tdouble decimal = number;\n\n\t\tSystem.out.println("Integer: " + number);\n\t\tSystem.out.println("Double: " + decimal);`)),
        ...outputExample(`Integer: 25\nDouble: 25.0`, [
            '`int number = 25;` declares an integer variable.',
            '`double decimal = number;` automatically converts the integer into a double.',
            'The converted value is stored in `decimal`.',
            'The output displays `25.0` instead of `25` because a double supports decimal-point representation.'
        ])
    }, {description: 'Converting int to long',
        ...codeExample(java(`int number = 1000;\n\t\tlong largeNumber = number;\n\n\t\tSystem.out.println(largeNumber);`)),
        ...outputExample(`1000`, [
            '`number` stores an integer value of `1000`.',
            '`long largeNumber = number;` automatically converts the integer into a long.',
            'The resulting value is stored in `largeNumber`.',
            'The output is `1000`.'
        ])
    }, {description: 'Converting char to int',
        ...codeExample(java(`char letter = 'A';\n\t\tint number = letter;\n\n\t\tSystem.out.println(number);`)),
        ...outputExample(`65`, [
            '`char letter = \'A\';` stores the character `A`.',
            '`int number = letter;` converts the character into its numeric Unicode value.',
            'The Unicode value of uppercase `A` is `65`.',
            'Therefore, the output is `65`.'
        ])
    }]
), TDE('Narrowing Casting (Manual Type Casting)', [
    'Narrowing Casting is the process of converting a larger primitive data type into a smaller or less precise primitive data type.',
    'It is also called **Explicit Type Casting** because the programmer must specify the destination data type using a cast operator.',
    'Unlike widening casting, narrowing casting can result in data loss, loss of precision, or changes in the value\'s range.'], [{
        ...syntax(`destinationDataType variableName = (destinationDataType) originalValue;`, [
        '**`destinationDataType`** - The data type to which the value will be converted.',
        '**`variableName`** - The variable that stores the converted value.',
        '**`=`** - Assignment operator.',
        '**`(destinationDataType)`** - Cast operator specifying the target data type.',
        '**`originalValue`** - The original value or variable being converted.',
        '**`;`** - Terminates the statement.'
        ]), description: 'Converting double to int',
        ...codeExample(java(`double decimal = 25.75;\n\t\tint number = (int) decimal;\n\n\t\tSystem.out.println("Double: " + decimal);\n\t\tSystem.out.println("Integer: " + number);`)),
        ...outputExample(`Double: 25.75\nInteger: 25`, [
            '`double decimal = 25.75;` declares a double variable.',
            '`(int) decimal` explicitly converts the double into an integer.',
            'The decimal portion `.75` is discarded.',
            'The converted value `25` is stored in `number`.',
            'The output displays both the original and converted values.'
        ]), explanation: '**Important:** Narrowing from floating-point to integer does not round to the nearest whole number. It truncates the fractional portion toward zero.'
    }, {description: 'Converting int to byte',
        ...codeExample(java(`int number = 130;
        byte smallNumber = (byte) number;\n
        System.out.println("Integer: " + number);
        System.out.println("Byte: " + smallNumber);`)),
        ...outputExample(`Integer: 130\nByte: -126`, [
            '`int number = 130;` stores the integer `130`.',
            '`(byte) number` converts the integer into a byte.',
            'A Java `byte` can only represent values from `-128` to `127`.',
            'Since `130` is outside this range, the conversion wraps around according to the byte\'s 8-bit representation.',
            'The resulting value is `-126`.'
        ]), explanation: 'This demonstrates that narrowing casting can change the original value.'
    }, {description: 'Converting double to float',
        ...codeExample(java(`double decimal = 123.456789;
        float smallDecimal = (float) decimal;\n
        System.out.println(decimal);
        System.out.println(smallDecimal);`)),
        ...outputExample(`123.456789\n123.45679`, [
            '`double` uses 64-bit floating-point precision.',
            '`float` uses 32-bit floating-point precision.',
            '`(float)` explicitly converts the double into a float.',
            'Some precision is lost because float cannot represent as many significant digits as double.'
        ])
    }, {description: 'Converting int to char',
        ...codeExample(java(`int number = 65;
        char letter = (char) number;

        System.out.println(letter);`)),
        ...outputExample(`A`, [
            '`int number = 65;` stores the numeric value `65`.',
            '`(char) number` converts the integer into a character.',
            'Unicode value `65` represents uppercase `A`.',
            'The output displays `A`.'
        ])
    }]
), {
    title: 'Comparison Between Widening and Narrowing Casting', ...table(
    ['Basis', 'Widening Casting', 'Narrowing Casting'],
    [['Other name', 'Implicit casting', 'Explicit casting'],
    ['Conversion', 'Smaller to larger compatible type', 'Larger to smaller or less precise type'],
    ['Process', 'Automatic', 'Manual'],
    ['Cast operator', 'Not required', 'Required'],
    ['Data loss', 'Usually preserves value; some floating-point precision loss is possible', 'May lose data or precision'],
    ['Syntax', '`double x = number;`', '`int x = (int) number;`'],
    ['Example', '`int` to `double`', '`double` to `int`']])
}, {...TD('Java Primitive Data Types and Their Sizes', 'Understanding primitive data types is important when learning type casting.'),
    ...table(
    ['Data type', 'Size', 'Description'],
    [['`byte`', '8 bits', 'Small signed integer'],
    ['`short`', '16 bits', 'Short signed integer'],
    ['`int`', '32 bits', 'Standard signed integer'],
    ['`long`', '64 bits', 'Large signed integer'],
    ['`float`', '32 bits', 'Single-precision floating-point'],
    ['`double`', '64 bits', 'Double-precision floating-point'],
    ['`char`', '16 bits', 'UTF-16 code unit'],
    ['`boolean`', 'Not specified as a fixed size', 'Represents `true` or `false`']], [ // Important notes:
        '`byte` ranges from -128 to 127.',
        '`short` ranges from -32,768 to 32,767.',
        '`int` ranges from -2,147,483,648 to 2,147,483,647.',
        '`long` supports a much larger integer range.',
        '`float` and `double` represent decimal and floating-point values.',
        '`char` stores a UTF-16 code unit, not necessarily an entire Unicode character.',
        '`boolean` cannot be converted to or from numeric primitive types through casting.'
    ])
}, TDList('Reference Type Casting', [
    'Reference Type Casting is the process of converting a reference variable from one class or interface type into another compatible class or interface type.',
    'Unlike primitive casting, reference casting works with objects and inheritance relationships.',
    <>There are two common forms:<ol><li>Upcasting</li><li>Downcasting</li></ol></>], TypeCastingReference
), TDList('Type Conversion Using Wrapper Classes', [
        'Java also supports conversions between primitive types and their corresponding wrapper classes.',
        'This involves two important concepts:'
    ], [TDSCOE('Boxing', 'Boxing converts a primitive value into its corresponding wrapper class object.', 
        `WrapperClass variableName = primitiveValue;`, java(`int number = 100;\n\t\tInteger object = number;\n\n\t\tSystem.out.println(object);`), 
        `100`, [
            '`int` is a primitive data type.',
            '`Integer` is its corresponding wrapper class.',
            '`Integer object = number;` performs automatic boxing.',
            'The primitive value is represented by an Integer object.'
        ]
    ), TDSCOE('Unboxing', 'Unboxing converts a wrapper class object into its corresponding primitive data type.', 
        `primitiveType variableName = wrapperObject;`, java(`Integer object = 100;\n\t\tint number = object;\n\n\t\tSystem.out.println(number);`), 
        output(`100`, [
            '`Integer object = 100;` creates an Integer object through autoboxing.',
            '`int number = object;` automatically converts the Integer object into an int.',
            'This process is called unboxing.',
            'The output is `100`.'
        ]), '**Important:** Unboxing a `null` wrapper reference causes a `NullPointerException`.'
    )]
), TDList('String Conversion vs. Type Casting', 'One important distinction in Java is that converting a String into a numeric value is generally called **parsing**, not primitive type casting.', [
    TDSCOE('String to Integer', '', `int variableName = Integer.parseInt(stringValue);`, 
        java(`String number = "100";\n\t\tint result = Integer.parseInt(number);\n\n\t\tSystem.out.println(result);`),
        `100`, [
            '`String number = "100";` stores the text `"100"`.',
            '`Integer.parseInt()` converts the numeric text into an integer.',
            '`result` stores the integer value.',
            'The output is `100`.'
        ]
    ), TDSCOE('String to Double', '', `double variableName = Double.parseDouble(stringValue);`, 
        java(`String price = "99.50";
        double result = Double.parseDouble(price);\n
        System.out.println(result);`),
        `99.5`, 'The `Double.parseDouble()` method converts the numeric String into a primitive double.'
    ), TDSCOE('Number to String', '', `String variableName = String.valueOf(value);`, 
        java(`int number = 100;\n\t\tString result = String.valueOf(number);\n\n\t\tSystem.out.println(result);`),
        `100`, 'The `String.valueOf()` method converts the integer value into its String representation.'
    ), 
]), {title: 'Java Type Casting Syntax Summary', ...table(
    ['Type of conversion', 'Syntax', 'Example'],
    [['Widening', '`double x = value;`', '`double x = 10;`'],
    ['Narrowing', '`int x = (int) value;`', '`int x = (int) 10.5;`'],
    ['Upcasting', '`Parent x = new Child();`', '`Animal a = new Dog();`'],
    ['Downcasting', '`Child x = (Child) parent;`', '`Dog d = (Dog) a;`'],
    ['Boxing', '`Integer x = value;`', '`Integer x = 10;`'],
    ['Unboxing', '`int x = object;`', '`int x = integerObject;`'],
    ['String to int', '`Integer.parseInt(value)`', '`Integer.parseInt("10")`'],
    ['String to double', '`Double.parseDouble(value)`', '`Double.parseDouble("10.5")`'],
    ['Number to String', '`String.valueOf(value)`', '`String.valueOf(10)`']])
}, {title: 'Common Mistakes in Java Type Casting', ...table(
    ['Mistake', 'Explanation', 'Correct approach'],
    [['Forgetting the cast operator', 'Narrowing primitive conversion requires explicit casting.', '`int x = (int) 10.5;`'],
    ['Expecting rounding', 'Casting a double to int truncates the decimal portion.', 'Use `Math.round()` when rounding is intended.'],
    ['Ignoring data loss', 'Narrowing can change the original value.', "Check the destination type's range."],
    ['Casting incompatible objects', 'Can cause `ClassCastException`.', 'Check using `instanceof`.'],
    ['Parsing invalid numeric text', 'Can cause `NumberFormatException`.', 'Validate the String before parsing.'],
    ['Unboxing null', 'Can cause `NullPointerException`.', 'Check for `null` first.']])
}, keyTakeways([
    'Type casting converts a value from one data type into another.',
    'Widening casting is generally automatic and converts between compatible primitive types.',
    'Narrowing casting requires an explicit cast operator.',
    'Narrowing casting may result in data loss or precision loss.',
    'Upcasting converts a subclass reference into a superclass reference.',
    'Downcasting converts a superclass reference into a subclass reference.',
    'Boxing converts primitive values into wrapper objects.',
    'Unboxing converts wrapper objects into primitive values.',
    '`Integer.parseInt()` and `Double.parseDouble()` convert numeric Strings into primitive values.',
    '`String.valueOf()` converts values into their String representation.'
]), links([
    '[Java Language Specification – Chapter 5: Conversions and Contexts](https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-5.html?utm_source=chatgpt.com) — Official specification covering primitive and reference conversions.',
    '[Java SE 21 Language Specification – Type Conversions](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html?source=marketeer\&utm_source=chatgpt.com) — Detailed rules for Java conversion operations.',
    '[Baeldung – Java Primitive Conversions](https://www.baeldung.com/java-primitive-conversions?utm_source=chatgpt.com) — Additional examples of primitive type conversion.',
])]
/*
Technical note: The examples use standard Java syntax and are suitable for modern Java versions. Exact floating-point output can vary with the values being converted.
**Recommended next topic:** Java Operators Cheat Sheet, covering arithmetic, relational, logical, assignment, unary, and bitwise operators with syntax, examples, outputs, and explanations.
*/