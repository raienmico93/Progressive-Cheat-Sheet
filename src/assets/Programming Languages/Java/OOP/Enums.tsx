import { type Components } from "../../../../components/Documentation"
import { code, codeExample, java, keyTakeways, links, output, syntax, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable"

export const JavaEnums: Components[] = [TDE('What is Java Enum?', [
    'An **Enum (Enumeration)** in Java is a special data type used to define a fixed collection of named constants.',
    'It is useful when a variable should only accept one value from a predefined set of choices.',
    <>For example, an application may have a fixed set of days:<ul><li>MONDAY</li><li>TUESDAY</li><li>WEDNESDAY</li><li>THURSDAY</li><li>FRIDAY</li><li>SATURDAY</li><li>SUNDAY</li></ul></>,
    'Instead of declaring these values as separate variables or using ordinary strings, Java allows developers to group them into an enum.',
    <>Purpose of Java Enums:<ol>
    <li>Define a fixed set of constants.</li>
    <li>Improve code readability.</li>
    <li>Prevent invalid values from being assigned to enum variables.</li>
    <li>Make programs easier to maintain.</li>
    <li>Organize related constant values into one data type.</li>
    </ol></>], {
        ...syntax(`enum EnumName {\n\tCONSTANT1,\n\tCONSTANT2,\n\tCONSTANT3\n}`, [
        '**`enum`** - Keyword used to declare an enum.',
        '**`EnumName`** - Name of the enumeration.',
        '**`{ }`** - Encloses the enum declaration.',
        '**`CONSTANT1`** - First predefined constant.',
        '**`CONSTANT2`** - Second predefined constant.',
        '**`CONSTANT3`** - Third predefined constant.',
        '**`,`** - Separates enum constants.',
        '**`;`** - Optional after the final constant if no additional members follow; required before fields, constructors, or methods.'
        ]), ...codeExample(`enum Day {\n\tMONDAY,\n\tTUESDAY,\n\tWEDNESDAY,\n\tTHURSDAY,\n\tFRIDAY,\n\tSATURDAY,\n\tSUNDAY\n}`, [
            '`enum` is the Java keyword used to declare an enumeration.', '`Day` is the name of the enum.',
            '`MONDAY` through `SUNDAY` are enum constants.', 'Each constant represents a predefined value.'
        ]), explanation: '**Important:** By convention, enum names use PascalCase, while enum constants use uppercase letters with underscores when necessary.'
    }
), TDSCOE('Declaring and Using an Enum', 'Declaring an enum creates a custom data type containing predefined constants. Using an enum means creating a variable that stores one of those constants.', 
    `EnumName variableName = EnumName.CONSTANT;`,
    code(java(`Color myColor = Color.RED;\n\n\t\tSystem.out.println(myColor);`, `enum Color {\n\tRED,\n\tGREEN,\n\tBLUE\n}`), [
    '`enum Color` declares an enumeration named `Color`.',
    '`RED`, `GREEN`, and `BLUE` are its constants.',
    '`Color myColor` declares a variable of type `Color`.',
    '`Color.RED` accesses the `RED` constant.',
    '`System.out.println(myColor)` displays the selected constant.'
    ]), `RED`, 'Unlike a regular string variable, `myColor` can only hold a valid constant belonging to the `Color` enum.'
), TDList('Types and Common Uses of Java Enums', 'Java enums can be used in several ways, from simple constants to more advanced structures containing fields and methods.', [
    // Common Java Enum Operations
    TDSCOE('A. Using Enum in a Switch Statement', 'An enum can be used with a `switch` statement to execute different blocks of code depending on the selected enum constant.', 
        `switch (enumVariable) {\n\tcase CONSTANT1:\n\t\t// statements\n\t\tbreak;\n\n\tcase CONSTANT2:\n\t\t// statements\n\t\tbreak;\n\n\tdefault:\n\t\t// statements\n}`, 
        code(java(`Day today = Day.MONDAY;\n\n\t\tswitch (today) {
\t\t\tcase MONDAY:\n\t\t\t\tSystem.out.println("Start of the week");\n\t\t\t\tbreak;\n
\t\t\tcase TUESDAY:\n\t\t\t\tSystem.out.println("Second day");\n\t\t\t\tbreak;\n
\t\t\tcase WEDNESDAY:\n\t\t\t\tSystem.out.println("Middle of the week");\n\t\t\t\tbreak;\n
\t\t\tdefault:\n\t\t\t\tSystem.out.println("Invalid day");\n\t\t}`, `enum Day {\n\tMONDAY,\n\tTUESDAY,\n\tWEDNESDAY\n}`), [
        '`today` stores the `MONDAY` enum constant.',
        '`switch(today)` checks the value of the enum variable.',
        '`case MONDAY` matches the current value.',
        '`break` terminates the switch statement.',
        'The matching block displays `Start of the week`.'
        ]), `Start of the week`, ''
    ), TDSCOE('B. `values()` – Retrieve All Enum Constants', 'The `values()` method returns an array containing all constants declared in an enum, in their declaration order.', 
        `EnumName.values();`, code(java(`for (Color c : Color.values()) {\n\t\t\tSystem.out.println(c);\n\t\t}`, `enum Color {\n\tRED,\n\tGREEN,\n\tBLUE\n}`), [
        '`Color.values()` retrieves all constants.',
        'The `for-each` loop iterates through the returned array.',
        '`c` represents the current enum constant.',
        '`println()` displays each constant.'
        ]), `RED\nGREEN\nBLUE`
    ), TDSCOE('C. `valueOf()` – Convert a String into an Enum Constant', 'The `valueOf()` method retrieves an enum constant using its exact name as a String.', 
        `EnumName.valueOf("CONSTANT_NAME");`, code(java(`Color selected = Color.valueOf("GREEN");\n\n\t\tSystem.out.println(selected);`, `enum Color {\n\tRED,\n\tGREEN,\n\tBLUE\n}`), [
        '`"GREEN"` is the String passed to `valueOf()`.',
        '`valueOf()` searches for an enum constant with that exact name.',
        'The returned constant is stored in `selected`.',
        'The result is displayed as `GREEN`.'
        ]), `GREEN`, '**Important:** The name must match exactly, including capitalization. An unknown name causes an `IllegalArgumentException`.'
    ), TDSCOE('D. `ordinal()` – Retrieve the Position of an Enum Constant', 'The `ordinal()` method returns the zero-based position of an enum constant according to its declaration order.', 
        `enumVariable.ordinal();`, code(java(`Level myLevel = Level.HIGH;\n\n\t\tSystem.out.println(myLevel.ordinal());`, `enum Level {\n\tLOW,\n\tMEDIUM,\n\tHIGH\n}`)), 
        `2`, [
            <>The enum constants have these positions:<ul><li>LOW - 0</li><li>MEDIUM - 1</li><li>HIGH - 2</li></ul></>,
            'Since `HIGH` is the third constant, its zero-based ordinal is `2`.',
            '**Note:** Avoid using `ordinal()` as a permanent identifier or database value because changing the declaration order changes the ordinal numbers.'
        ]
    ), TDSCOE('E. `name()` – Retrieve the Exact Enum Constant Name', 'The `name()` method returns the exact name of an enum constant as declared.', 
        `enumVariable.name();`, code(java(`Status currentStatus = Status.APPROVED;\n\n\t\tSystem.out.println(currentStatus.name());`, `enum Status {\n\tPENDING,\n\tAPPROVED,\n\tREJECTED\n}`)), 
        `APPROVED`, 'The `name()` method returns the exact declared identifier of the selected enum constant.'
    ), TDSCOE('F. `compareTo()` – Compare Enum Constants', 'The `compareTo()` method compares two enum constants according to their declaration order.', 
        `enumVariable1.compareTo(enumVariable2);`, java(`System.out.println(Level.LOW.compareTo(Level.HIGH));
\t\tSystem.out.println(Level.HIGH.compareTo(Level.LOW));
\t\tSystem.out.println(Level.MEDIUM.compareTo(Level.MEDIUM));`, `enum Level {\n\tLOW,\n\tMEDIUM,\n\tHIGH\n}`), 
        output(`-2\n2\n0`, [
        'Negative result: The first constant comes before the second.',
        'Positive result: The first constant comes after the second.',
        'Zero: Both constants are the same.',
        ]), 'The result is based on their declaration positions.'
    ), TDSCOE('G. `toString()` – Convert an Enum Constant into a String', 'The `toString()` method returns the String representation of an enum constant. By default, it returns the constant\'s name, but it can be overridden.', 
        `enumVariable.toString();`, code(java(`Status status = Status.PENDING;\n\n\t\tSystem.out.println(status.toString());`, `enum Status {\n\tPENDING,\n\tAPPROVED,\n\tREJECTED\n}`), [
        'The `toString()` method returns the String representation of `PENDING`.',
        'Unlike `name()`, `toString()` can be customized by overriding it in an enum.']), `PENDING`
    )
    ]
), TDList('Advanced Java Enum Features', '', [
    TDSCOE('A. Enum with Fields (Instance Variables)', [
        'An enum can contain fields that store additional information for each constant.',
        'This is useful when each enum constant needs its own associated value.'
    ], `enum EnumName {\n\tCONSTANT1(value1),\n\tCONSTANT2(value2);\n\n\tprivate dataType fieldName;\n}`, 
        code(java(`Size mySize = Size.MEDIUM;\n\n\t\tSystem.out.println(mySize.getDescription());`, `enum Size {
\tSMALL("Small Size"),\n\tMEDIUM("Medium Size"),\n\tLARGE("Large Size");\n\n\tprivate String description;\n
\tSize(String description) {\n\t\tthis.description = description;\n\t}\n
\tpublic String getDescription() {\n\t\treturn description;\n\t}
}`), [
        '`description` is an instance variable.',
        'Each enum constant has its own description.',
        '`Size(String description)` initializes the field.',
        '`getDescription()` retrieves the stored description.',
        '`Size.MEDIUM` selects the MEDIUM constant.'
        ]), `Medium Size`
    ), TDSCOE('B. Enum with Constructors', [
        'An enum constructor initializes the data associated with each enum constant.',
        'Unlike ordinary classes, enum constructors cannot be called directly using `new`. Java invokes them when the enum constants are initialized.'
    ], `enum EnumName {\n\tCONSTANT1(argument1),\n\tCONSTANT2(argument2);\n\n\tEnumName(dataType parameter) {\n\t\t// initialization\n\t}\n}`, 
        code(java(`Planet p = Planet.MARS;\n\n\t\tSystem.out.println(p.getNumber());`, `enum Planet {
\tEARTH(1),\n\tMARS(2),\n\tJUPITER(3);\n\n\tprivate int number;\n
\tPlanet(int number) {\n\t\tthis.number = number;\n\t}\n
\tpublic int getNumber() {\n\t\treturn number;\n\t}\n}`), [
        '`EARTH(1)`, `MARS(2)`, and `JUPITER(3)` pass arguments to the constructor.',
        '`Planet(int number)` receives the argument.',
        '`this.number = number` stores the argument in the instance variable.',
        '`getNumber()` retrieves the stored number.',
        '`Planet.MARS` returns `2`.'
        ]), `2`, '**Important:** Enum constructors are implicitly private. They cannot be declared `public` or `protected`.'
    ),  TDSCOE('C. Enum with Methods', 'An enum can contain methods just like a regular Java class. These methods perform operations related to the enum constants.', 
        `enum EnumName {\n\tCONSTANT1,\n\tCONSTANT2;\n\n\treturnType methodName() {\n\t\t// statements\n\t}\n}`, 
        code(java(`System.out.println(Operation.ADD.calculate(10, 5));
\t\tSystem.out.println(Operation.SUBTRACT.calculate(10, 5));`, `enum Operation {
\tADD,\n\tSUBTRACT;\n
\tpublic int calculate(int a, int b) {\n\n\t\tif (this == ADD) {\n\t\t\treturn a + b;\n\t\t}\n\n\t\treturn a - b;\n\t}\n}`), [
        '`Operation` defines two constants.',
        '`calculate()` is a method inside the enum.',
        '`this == ADD` checks whether the current enum constant is `ADD`.',
        '`a + b` performs addition.',
        '`a - b` performs subtraction.'
        ]), `15\n5`, 'The enum method performs different operations depending on the selected constant.'
    ),  TDSCOE('D. Enum with Customized `toString()`', 'An enum can override the `toString()` method to display a more readable or customized representation of its constants.', 
        `@Override\npublic String toString() {\n\treturn "custom value";\n}`, 
        code(java(`Status status = Status.APPROVED;\n\n\t\tSystem.out.println(status);`, `enum Status {\n\tPENDING,\n\tAPPROVED,\n\tREJECTED;\n
\t@Override\n\tpublic String toString() {\n\t\treturn switch (this) {
\t\t\tcase PENDING -> "Waiting for Approval";
\t\t\tcase APPROVED -> "Application Approved";
\t\t\tcase REJECTED -> "Application Rejected";\n\t\t};\n\t}\n}`), [
        '`@Override` indicates that the method overrides an inherited method.',
        '`toString()` provides a customized String representation.',
        '`switch (this)` checks the current enum constant.',
        'The arrow (`->`) returns the corresponding description.',
        ]), `Application Approved`, 'This example uses a switch expression, available since Java 14.'
    ), TDSCOE('E. Enum with Abstract Methods', [
        'An enum can declare an abstract method that each enum constant must implement.',
        'This is useful when different constants need to perform different behaviors.'
    ], `enum EnumName {
\tCONSTANT1 {\n\t\t@Override\n\t\tvoid methodName() {\n\t\t\t// implementation\n\t\t}\n\t},\n
\tCONSTANT2 {\n\t\t@Override\n\t\tvoid methodName() {\n\t\t\t// implementation\n\t\t}\n\t};
\n\tabstract void methodName();\n}`, 
        code(java(`Animal.DOG.sound();\n\n\t\tAnimal.CAT.sound();`, `enum Animal {
\tDOG {\n\t\t@Override\n\t\tvoid sound() {\n\t\t\tSystem.out.println("Bark");\n\t\t}\n\t},\n
\tCAT {\n\t\t@Override\n\t\tvoid sound() {\n\t\t\tSystem.out.println("Meow");\n\t\t}\n\t};\n
\tabstract void sound();\n}`), [
        '`Animal` is the enum.',
        '`DOG` and `CAT` are enum constants.',
        '`sound()` is an abstract method.',
        'Each constant provides its own implementation.',
        'Calling `Animal.DOG.sound()` executes the DOG implementation.',
        'Calling `Animal.CAT.sound()` executes the CAT implementation.'
        ]), `Bark\nMeow`
    )
]), {
    title: 'Java Enum Quick Reference Table', ...table(
    ["Method / Feature", "Syntax", "Purpose"],
    [["Declaration", "enum Color { RED, BLUE }", "Create an enum"],
    ["Access constant", "Color.RED", "Access a constant"],
    ["Assign constant", "Color c = Color.RED;", "Store an enum value"],
    ["values()", "Color.values()", "Retrieve all constants"],
    ["valueOf()", "Color.valueOf(\"RED\")", "Retrieve constant by name"],
    ["ordinal()", "c.ordinal()", "Get declaration position"],
    ["name()", "c.name()", "Get exact constant name"],
    ["toString()", "c.toString()", "Get String representation"],
    ["compareTo()", "c1.compareTo(c2)", "Compare declaration order"],
    ["Fields", "private int value;", "Store additional data"],
    ["Constructor", "Color(int value) { }", "Initialize enum data"],
    ["Method", "void display() { }", "Define enum behavior"],
    ["Abstract method", "abstract void display();", "Require constant-specific implementations"],
    ["Switch", "switch(c) { ... }", "Execute based on enum value"]])
}, {
    ...TDE('Important Differences Between Java Enums and Other Data Types', '', {
        codeExamples: [
            code(`enum Status {\n\tPENDING,\n\tAPPROVED,\n\tREJECTED\n}`),
            code(`Status current = Status.APPROVED;`, '', 'With an enum'),
            code(`String current = "APPROVED";`, '', 'With a String'),
        ], explanation: 'The String variable could also accept `"APPROVVED"` due to a spelling mistake. The enum variable cannot accept an undeclared constant.'
    }), ...table(
    ["Feature", "Enum", "String", "Integer"],
    [["Data type", "Custom enum type", "Text", "Whole number"],
    ["Predefined values", "Yes", "No", "No"],
    ["Can contain invalid arbitrary values", "No", "Yes", "Yes"],
    ["Supports methods", "Yes", "Yes", "Primitive type: no"],
    ["Supports constructors", "Yes, internally", "Not user-defined for String", "Not applicable"],
    ["Type safety", "Strong", "Less restrictive", "Less restrictive"]])
}, TD('Advantages of Java Enums', [
    '**Type Safety:** Restricts variables to predefined enum constants.',
    '**Readability:** Makes code easier to understand.',
    '**Maintainability:** Keeps related constants organized in one location.',
    '**Reliability:** Reduces errors caused by arbitrary String or integer values.',
    '**Object-Oriented Features:** Supports fields, constructors, and methods.',
    '**Switch Compatibility:** Works with switch statements and switch expressions.',
    '**Built-in Methods:** Provides methods such as `values()`, `valueOf()`, `name()`, and `ordinal()`.'
]), TD('Important Rules and Reminders', [
    'Use the `enum` keyword to declare an enumeration.',
    'Enum constants are conventionally written in uppercase.',
    'Enum constants are implicitly `public`, `static`, and `final`.',
    'An enum cannot be instantiated using `new`.',
    'An enum cannot extend another class because it already extends `java.lang.Enum`.',
    'An enum can implement interfaces.',
    'Enum constructors cannot be public or protected.',
    'Enum constants must appear before fields, constructors, and methods.',
    'A semicolon separates enum constants from additional members.',
    'Use `==` to compare enum constants.',
    'Avoid relying on `ordinal()` for permanent identifiers.',
    '`valueOf()` requires an exact constant name.'
]), TDSCOE('Complete Java Enum Example', [
    'This example combines enum declaration, constructors, fields, methods, and a switch statement.',
    '**Scenario:** A student enrollment system uses an enum to represent enrollment statuses.'
    ], '', code(java(`EnrollmentStatus status = EnrollmentStatus.APPROVED;\n\n\t\tSystem.out.println("Status: " + status);
\t\tSystem.out.println("Description: " + status.getDescription());\n\n\t\tswitch (status) {
\t\t\tcase PENDING:\n\t\t\t\tSystem.out.println("Please wait.");\n\t\t\t\tbreak;\n
\t\t\tcase APPROVED:\n\t\t\t\tSystem.out.println("Welcome, student!");\n\t\t\t\tbreak;\n
\t\t\tcase REJECTED:\n\t\t\t\tSystem.out.println("Enrollment unsuccessful.");\n\t\t\t\tbreak;
\t\t}`, `enum EnrollmentStatus {
    PENDING("Waiting for Review"),\n\tAPPROVED("Enrollment Accepted"),\n\tREJECTED("Enrollment Denied");\n
    private String description;\n
    EnrollmentStatus(String description) {\n\t\tthis.description = description;\n\t}\n
    public String getDescription() {\n\t\treturn description;\n\t}
}`), [
    '`EnrollmentStatus` declares the enum.',
    '`PENDING`, `APPROVED`, and `REJECTED` define the available statuses.',
    '`description` stores additional information for each constant.',
    'The constructor initializes the description.',
    '`getDescription()` retrieves the description.',
    '`EnrollmentStatus.APPROVED` selects the approved status.',
    'The `switch` statement determines which message to display.'
    ]), `Status: APPROVED\nDescription: Enrollment Accepted\nWelcome, student!`, 
    'This example demonstrates how Java enums can organize related constants and their corresponding behaviors.'
), {
    title: 'Final Summary', ...table(
    ["Topic", "Main concept"],
    [["Enum Definition", "A special data type containing predefined constants"],
    ["Declaration", "Uses the enum keyword"],
    ["Enum Constants", "Represent fixed named values"],
    ["Enum Variables", "Store one enum constant"],
    ["Switch", "Executes code based on an enum value"],
    ["values()", "Returns all enum constants"],
    ["valueOf()", "Retrieves a constant by its name"],
    ["ordinal()", "Returns the constant's zero-based position"],
    ["name()", "Returns the exact constant name"],
    ["compareTo()", "Compares constants by declaration order"],
    ["Fields", "Store additional information"],
    ["Constructors", "Initialize enum constants"],
    ["Methods", "Define enum behavior"],
    ["Abstract Methods", "Require individual constant implementations"]])
}, keyTakeways([
    'Java Enums provide a type-safe and organized way to represent a fixed set of related values. ',
    'They are more powerful than ordinary constants because they can also contain fields, constructors, and methods.'
]), links([
    '[Dev.java – Enums](https://dev.java/learn/classes-objects/enums/?utm_source=chatgpt.com) — Modern explanations of enum declarations, comparisons, methods, and constructors.',
    '[Oracle Java Tutorials – Enum Types](https://docs.oracle.com/javase/tutorial/java/javaOO/enum.html?utm_source=chatgpt.com) — Enum fundamentals, examples, and advanced features.',
    '[Oracle Java SE API – Enum Class](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/Enum.html?utm_source=chatgpt.com) — Technical reference for built-in enum methods.',
    '[Java Language Specification – Enum Classes](https://docs.oracle.com/en/java/javase/26/docs/specs/jls26.pdf?utm_source=chatgpt.com#page=348) — Formal language rules governing enum declarations.'
])]
// **Recommended next topic:** Java Collections Framework, particularly `ArrayList`, `HashSet`, `HashMap`, and `EnumSet`, to understand how Java stores and manages groups of data.