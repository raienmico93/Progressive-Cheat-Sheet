import { type Components } from "../../../../components/Documentation"
import { code, codeExample, codeSyntax, java, keyTakeways, links, output, outputExample, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable"

export const JavaTypeChecking: Components[] = [TDE('What is Java Type Checking?', [
    '**Java Type Checking** is the process of determining whether a value, variable, expression, or object is compatible with a particular data type.',
    'It ensures that operations are performed using appropriate data types and helps prevent type-related programming errors.',
    'Java uses a **strong, statically typed type system**, meaning that types are checked primarily during compilation, with additional checks performed at runtime when necessary.'], 
    [{
        ...codeExample(`int age = 18;\nString name = "John";`, [
        '`int` specifies that `age` stores an integer.',
        '`String` specifies that `name` stores text.',
        'Java checks whether the assigned values are compatible with their declared types.'
        ])
    }, {description: 'However, this statement produces a compilation error',
        ...codeExample(`int age = "eighteen";`, 'The String value `"eighteen"` cannot be assigned directly to an `int` variable.')
    }]
), TDList('Types of Java Type Checking', 'Java type checking can be understood through two major categories.', [
    TDE('Compile-Time Type Checking (Static Type Checking)', [
        'The process of checking type compatibility during compilation, before the program executes.',
        'It detects incompatible assignments, invalid method arguments, and other type-related errors.'
    ], [{
        ...codeExample(java(`int number = 100;\n\n\t\tSystem.out.println(number);`)),
        ...outputExample(`100`, [
            '- `int` declares an integer variable.',
            '- `number` is the variable name.',
            '- `100` is an integer value.',
            '- The compiler checks that the assigned value is compatible with the declared type.'
        ])
    }, {description: 'Example of a compilation error',
        ...codeExample(java(`int number = "Hello";\n\n\t\tSystem.out.println(number);`)),
        ...outputExample(`Compilation Error`, 'Java does not allow a String value to be assigned directly to an integer variable.')
    }]), TDE('Runtime Type Checking (Dynamic Type Checking)', [
        'The process of checking an object\'s actual type while the program is executing.',
        <>Java performs runtime checks in situations such as:<ul>
        <li>Using the `instanceof` operator.</li>
        <li>Performing reference type casting.</li>
        <li>Checking whether an object can be assigned to a particular reference type.</li>
        </ul></>
    ], [{
        ...codeExample(java(`Object value = "Hello";\n\n\t\tif (value instanceof String) {\n\t\t\tSystem.out.println("The object is a String.");\n\t\t}`)),
        ...outputExample(`The object is a String.`, [
        '`Object` is a general reference type.',
        '`value` references a String object.',
        '`instanceof` checks whether the referenced object is an instance of `String`.',
        'Since the condition is true, Java executes the `if` statement.'
        ])
    }])
]), TDList('Java Type Checking Operators and Methods', 'The following are important operators and methods used to examine or verify types in Java.', [
    TDSCOE('A. `instanceof` Operator – Check an Object\'s Type', 'The `instanceof` operator determines whether an object is an instance of a specified class, subclass, or interface.', 
        codeSyntax(`object instanceof DataType`, [
            '**`object`** - Object whose type will be checked.',
            '**`instanceof`** - Java keyword used to perform the type check.',
            '**`DataType`** - Class, interface, or reference type being checked.'
        ]), java(`Object name = "John";\n\n\t\tSystem.out.println(name instanceof String);\n\t\tSystem.out.println(name instanceof Integer);`),
        `true\nfalse`, [
            '`name` references a String object.',
            '`name instanceof String` returns `true`.',
            '`name instanceof Integer` returns `false`.',
            'The operator returns a Boolean value (`true` or `false`).',
            '**Important:** If the object reference is `null`, `instanceof` returns `false`.'
        ]
    ), TDSCOE('B. `getClass()` – Retrieve an Object\'s Actual Class', [
        'The `getClass()` method returns the runtime class of an object.',
        'It is useful when you need to identify the exact class of an object rather than check whether it belongs to a particular class hierarchy.'
    ], [
        codeSyntax(`object.getClass()`), codeSyntax(`object.getClass().getSimpleName()`, [
            '**`object`** - Existing object whose class is being examined.',
            '**`getClass()`** - Retrieves the object\'s runtime Class object.',
            '**`getSimpleName()`** - Retrieves the class\'s simple name as a String.'
        ], 'To retrieve the class name')
    ], java(`Object value = "Hello Java";\n\n\t\tSystem.out.println(value.getClass());\n\t\tSystem.out.println(value.getClass().getSimpleName());`),
        `class java.lang.String\nString`, [
            '`value` references a String object.',
            '`getClass()` retrieves the actual runtime class.',
            '`getSimpleName()` returns the class name without its package.',
            '**Important:** Calling `getClass()` on a `null` reference causes a `NullPointerException`.'
        ]
    ), TDSCOE('C. `Class.isInstance()` – Check an Object Against a Class', [
        'The `isInstance()` method checks whether an object is an instance of the class represented by a particular `Class` object.', 
        'It performs a runtime type check similar to `instanceof`.'
    ],  codeSyntax(`ClassName.class.isInstance(object);`, [
            '**`ClassName`** - Class being checked.',
            '**`.class`** - Obtains the Class object representing that class.',
            '**`isInstance()`** - Checks the object\'s compatibility with the class.',
            '**`object`** - Object being examined.'
        ]), java(`Object value = "Java";\n\n\t\tSystem.out.println(String.class.isInstance(value));\n\t\tSystem.out.println(Integer.class.isInstance(value));`),
        `true\nfalse`, [
            '`String.class` represents the String class.',
            '`isInstance(value)` checks whether `value` is compatible with String.',
            'The first result is `true` because `value` references a String.',
            'The second result is `false` because it does not reference an Integer.',
            '**Difference from `instanceof`**:** `isInstance()` is useful when the class to check is represented by a variable or obtained dynamically.'
        ]
    ), TDSCOE('D. `Class.isAssignableFrom()` – Check Type Compatibility Between Classes', [
        'The `isAssignableFrom()` method determines whether an object of one class can be assigned to a reference variable of another class without an explicit cast.',
        'It checks the inheritance or interface relationship between two class types.'
    ], codeSyntax(`TargetClass.class.isAssignableFrom(SourceClass.class);`, [
            '**`TargetClass`** - The class that will receive the object.',
            '**`SourceClass`** - The class being checked for compatibility.',
            '**`isAssignableFrom()`** - Checks whether the source type can be assigned to the target type.',
            '**`.class`** - Obtains the Class object representing a type.'
        ]), java(`System.out.println(Animal.class.isAssignableFrom(Dog.class));\n\n\t\tSystem.out.println(Dog.class.isAssignableFrom(Animal.class));`, `class Animal { }\n\nclass Dog extends Animal { }`),
        `true\nfalse`, [
            '`Dog` extends `Animal`.',
            'A Dog object can be assigned to an Animal reference.',
            'Therefore, `Animal.class.isAssignableFrom(Dog.class)` returns `true`.',
            'An Animal object cannot automatically be assigned to a Dog reference.',
            'Therefore, the second statement returns `false`.',
            '**Remember:** The target class comes first, followed by the source class.'
        ]
    ), TDSCOE('E. Type Casting – Convert a Reference to Another Compatible Type', [
        'Type casting is the process of converting a value or reference from one type to another compatible type.',
        'In reference type checking, casting is commonly used when converting a superclass reference into a subclass reference.'
    ], codeSyntax(`TargetType variable = (TargetType) object;`, [
            '**`TargetType`** - The type to which the reference will be converted.',
            '**`variable`** - Variable that receives the converted reference.',
            '**`(TargetType)`** - Cast operator specifying the target type.',
            '**`object`** - Existing reference being converted.'
        ]), java(`Animal animal = new Dog();\n\t\tDog dog = (Dog) animal;\n\t\tdog.bark();`, `class Animal {\n\tvoid sound() {\n\t\tSystem.out.println("Animal sound");\n\t}\n}\n
class Dog extends Animal {\n\tvoid bark() {\n\t\tSystem.out.println("Dog barking");\n\t}\n}`),
        output(`Dog barking`, [
            '`Animal animal = new Dog();` creates a Dog object referenced by an Animal variable.',
            '`(Dog) animal` converts the reference into a Dog reference.',
            '`dog.bark()` calls the Dog class method.',
            'The output is `Dog barking`.',
        ]), '**Important:** Casting does not change the actual object. It changes the reference\'s declared type. An incompatible reference cast causes a `ClassCastException` at runtime.'
    ), TDSCOE('F. Pattern Matching with `instanceof` – Check and Convert an Object', [
        'Pattern matching for `instanceof` combines type checking and variable declaration in one operation.',
        'It allows Java to check an object\'s type and automatically create a variable of the matching type.',
        'This feature became a permanent Java language feature in Java 16.'
    ], codeSyntax(`object instanceof DataType variable`, [
            '**`object`** - Object being examined.',
            '**`instanceof`** - Performs the type check.',
            '**`DataType`** - Expected object type.',
            '**`variable`** - New variable available when the pattern matches.'
        ]), java(`Object value = "Hello Java";\n\n\t\tif (value instanceof String text) {\n\t\t\tSystem.out.println(text.length());\n\t\t}`),
        `10`, [
            '`value` references a String object.',
            '`instanceof String text` checks the object\'s type.',
            'If the check succeeds, Java makes the String variable `text` available.',
            '`text.length()` retrieves the number of characters.',
            '`"Hello Java"` contains 10 characters, including the space.',
            'This approach avoids writing a separate explicit cast.'
        ]
    )
]), {
    ...TD('Java Primitive Type Checking', [
        'Java also performs type checking on primitive data types.',
        'Primitive type checking ensures that primitive values are assigned and used with compatible primitive data types.',
        'Java has eight primitive data types:'
    ]), ...table(
    ['Primitive type', 'Description', 'Example'],
    [['`byte`', 'Small integer', '`byte x = 10;`'],
    ['`short`', 'Short integer', '`short x = 1000;`'],
    ['`int`', 'Integer', '`int x = 100;`'],
    ['`long`', 'Large integer', '`long x = 100000L;`'],
    ['`float`', 'Single-precision decimal', '`float x = 10.5f;`'],
    ['`double`', 'Double-precision decimal', '`double x = 20.5;`'],
    ['`char`', 'Single UTF-16 code unit', "`char x = 'A';`"],
    ['`boolean`', 'True or false', '`boolean x = true;`']]), lists: [{examples: [{
        description: 'Compatible and Incompatible Assignments',
        ...codeExample(java(`int age = 18;\n\t\tdouble price = 99.99;\n\t\tchar grade = 'A';\n\t\tboolean passed = true;\n
\t\tSystem.out.println(age);\n\t\tSystem.out.println(price);\n\t\tSystem.out.println(grade);\n\t\tSystem.out.println(passed);`)),
        ...outputExample(``, [
            '18\n99.99\nA\ntrue',
            <>Each variable is assigned a value compatible with its declared primitive data type.<ul>
            <li>`age` stores an integer.</li>
            <li>`price` stores a decimal number.</li>
            <li>`grade` stores a character.</li>
            <li>`passed` stores a Boolean value.</li>
            </ul></>
        ])
    }, {
        description: 'Example: Incompatible Primitive Assignment',
        codeExamples: [
            code(java(`int number = 10.5;\n\n\t\tSystem.out.println(number);`), [
                'Output: **Compilation Error**',
                'Java does not automatically convert a `double` value into an `int` because that conversion may lose the decimal portion.'
            ]),
            code(java(`int number = (int) 10.5;\n\n\t\tSystem.out.println(number);`), 'The explicit cast converts the decimal value into an integer by discarding its fractional portion.', 'A valid alternative is')
        ], ...outputExample(`10`)
        
    }]}]
}, {
    ...TDSCOE('Java Type Checking Through Inheritance', [
        'Java type checking also determines whether an object belongs to a parent class, subclass, or implemented interface.',
        'An object of a subclass can be treated as an instance of its parent class.'
    ], ``, java(`Animal dog = new Dog();\n\t\tAnimal cat = new Cat();\n
\t\tSystem.out.println(dog instanceof Animal);
\t\tSystem.out.println(dog instanceof Dog);
\t\tSystem.out.println(dog instanceof Cat);\n
\t\tSystem.out.println(cat instanceof Animal);
\t\tSystem.out.println(cat instanceof Cat);`, `class Animal { }\n
class Dog extends Animal { }\n
class Cat extends Animal { }`), `true\ntrue\nfalse\ntrue\ntrue`), ...table(
    ['Expression', 'Result', 'Reason'],
    [['`dog instanceof Animal`', '`true`', 'Dog inherits Animal.'],
    ['`dog instanceof Dog`', '`true`', 'The actual object is a Dog.'],
    ['`dog instanceof Cat`', '`false`', 'Dog is not a Cat.'],
    ['`cat instanceof Animal`', '`true`', 'Cat inherits Animal.'],
    ['`cat instanceof Cat`', '`true`', 'The actual object is a Cat.']], 'This demonstrates the difference between an object\'s declared reference type and its actual runtime class.'
)}, {
    ...TD('Java Type Checking Syntax Summary', 'This table provides a quick reference to the most important type-checking operators and methods.'), ...table(
    ['Operator / Method', 'Syntax', 'Purpose'],
    [['`instanceof`', '`obj instanceof String`', 'Checks object type'],
    ['`getClass()`', '`obj.getClass()`', 'Retrieves actual runtime class'],
    ['`getSimpleName()`', '`obj.getClass().getSimpleName()`', 'Retrieves simple class name'],
    ['`isInstance()`', '`String.class.isInstance(obj)`', 'Checks object compatibility'],
    ['`isAssignableFrom()`', '`Animal.class.isAssignableFrom(Dog.class)`', 'Checks class inheritance compatibility'],
    ['Type casting', '`(String) obj`', 'Converts a compatible reference'],
    ['Pattern matching', '`obj instanceof String text`', 'Checks type and declares a matching variable']]
)}, {
    title: 'Important Differences Between Java Type Checking Methods', ...table(
    ['Feature', 'Main purpose', 'Returns'],
    [['`instanceof`', 'Checks whether an object belongs to a type', 'Boolean'],
    ['`getClass()`', 'Retrieves the exact runtime class', 'Class object'],
    ['`isInstance()`', 'Dynamically checks object compatibility', 'Boolean'],
    ['`isAssignableFrom()`', 'Checks compatibility between class types', 'Boolean'],
    ['Type casting', 'Converts a reference to another compatible type', 'Converted reference'],
    ['Pattern matching', 'Checks type and declares a matching variable', 'Boolean condition with variable']], [
        // Important reminders
        'Java does not have a `typeof` operator like JavaScript.',
        '`instanceof` works with reference types, not ordinary primitive values.',
        '`getClass()` cannot be called directly on a `null` reference.',
        '`instanceof` returns `false` when the tested reference is `null`.',
        'An invalid reference cast can cause a `ClassCastException`.',
        '`isAssignableFrom()` checks the relationship between classes, not individual objects.',
        'Pattern matching with `instanceof` requires Java 16 or later.'
    ])
}, {...TDSCOE('Complete Java Type Checking Example', 'The following program combines several type-checking techniques into one example.', ``,
    java(`Object animal = new Dog();\n
\t\t// 1. Using instanceof\n\t\tSystem.out.println(animal instanceof Dog);\n
\t\t// 2. Using getClass()\n\t\tSystem.out.println(animal.getClass().getSimpleName());\n
\t\t// 3. Using isInstance()\n\t\tSystem.out.println(Dog.class.isInstance(animal));\n
\t\t// 4. Using isAssignableFrom()\n\t\tSystem.out.println(Animal.class.isAssignableFrom(Dog.class));\n
\t\t// 5. Using type casting\n\t\tDog dog = (Dog) animal;\n\t\tdog.bark();\n
\t\t// 6. Using pattern matching\n\t\tif (animal instanceof Dog d) {\n\t\t\td.eat();\n\t\t}`, `class Animal {\n\tvoid eat() {\n\t\tSystem.out.println("Animal is eating.");\n\t}\n}\n
class Dog extends Animal {\n\tvoid bark() {\n\t\tSystem.out.println("Dog is barking.");\n\t}\n}`), `true\nDog\ntrue\ntrue\nDog is barking.\nAnimal is eating.`
), ...table(
    ['Code', 'Output', 'Explanation'],
    [['`animal instanceof Dog`', '`true`', 'The object is a Dog.'],
    ['`getSimpleName()`', '`Dog`', 'Retrieves the actual class name.'],
    ['`Dog.class.isInstance(animal)`', '`true`', 'Confirms that the object is compatible with Dog.'],
    ['`Animal.class.isAssignableFrom(Dog.class)`', '`true`', 'Dog is a subclass of Animal.'],
    ['`dog.bark()`', '`Dog is barking.`', 'Calls the Dog-specific method.'],
    ['`d.eat()`', '`Animal is eating.`', 'Calls the inherited Animal method.']
    ], 'The program demonstrates how Java identifies an object\'s actual type, checks its compatibility with another type, verifies inheritance relationships, and safely accesses subclass methods.'
)}, keyTakeways([
    'Java Type Checking verifies whether values and objects are compatible with specified data types.',
    'Compile-time checking detects incompatible types before program execution.',
    'Runtime checking examines actual object types while a program executes.',
    '`instanceof` checks whether an object belongs to a particular class or interface.',
    '`getClass()` retrieves an object\'s actual runtime class.',
    '`isInstance()` dynamically checks whether an object is compatible with a class.',
    '`isAssignableFrom()` checks inheritance and assignment compatibility between classes.',
    'Type casting converts a reference into another compatible reference type.',
    'Pattern matching combines type checking and variable declaration.',
    'Java\'s primitive data types are also checked for compatibility during compilation.'
]), links([
    '[Java Language Specification – Types, Values, and Variables](https://docs.oracle.com/javase/specs/jls/se22/jls22.pdf?utm_source=chatgpt.com#page=121)',
    '[Java Class API – isInstance() and isAssignableFrom()](https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Class.html?utm_source=chatgpt.com)',
    '[Oracle Java Language Updates – Safe Casting with instanceof](https://docs.oracle.com/en/java/javase/24/language/java-se-language-updates.pdf?utm_source=chatgpt.com#page=98)',
    '[Java Language Specification – Runtime Type Checking and Casting](https://docs.oracle.com/javase/specs/jls/se15/jls15.pdf?utm_source=chatgpt.com#page=525)'
])]
