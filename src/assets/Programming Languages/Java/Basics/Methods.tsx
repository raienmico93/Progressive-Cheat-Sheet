import { type Components } from "../../../../components/Documentation"
import { codeExample, codeSyntax, java, links, outputExample, syntax, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable"

export const JavaMethods: Components[] = [TDE('What are Java Methods?', [
    'A **method in Java** is a block of code that performs a specific task and executes when it is called or invoked.',
    'Methods are used to organize programs into smaller, reusable, and manageable sections of code. Instead of writing the same instructions repeatedly, programmers can create a method and call it whenever needed.',
    'In Java, methods are declared inside classes or interfaces.', <>Main purposes of Java methods:<ul>
        <li><b>Code reusability:</b> Allows programmers to reuse code without rewriting it.</li>
        <li><b>Modularity:</b> Divides a program into smaller sections.</li>
        <li><b>Organization:</b> Makes programs easier to understand and maintain.</li>
        <li><b>Abstraction:</b> Hides implementation details behind a method name and its parameters.</li>
        <li><b>Maintainability:</b> Makes debugging and updating code easier.</li>
    </ul></>, <>Two important terms<ol>
        <li><b>Method declaration:</b> Defines a method's name, return type, parameters, and body.</li>
        <li><b>Method invocation:</b> Executes a method by calling its name and supplying the required arguments.</li>
    </ol></>], {
        ...codeExample(java(`// Method invocation\n\t\tgreet();`, '', `// Method declaration\n\tpublic static void greet() {\n\t\tSystem.out.println("Hello, Java!");\n\t}`), [
            '`greet()` is declared as a method.', 'The method contains an instruction to display a message.',
            '`greet()` is called inside `main()`.', 'Java executes the statements inside the method.'
        ]), ...outputExample(`Hello, Java!`)
    }
), {...TDE('Basic Java Method Syntax', '', {
    syntaxes: [
        codeSyntax(`accessModifier static returnType methodName(parameters) {\n\t// Statements\n\treturn value;\n}`, 'The `static` keyword is optional, depending on whether the method belongs to the class or an object instance.', 'General syntax'),
        codeSyntax(`public static int addNumbers(int a, int b) {\n\tint sum = a + b;\n\treturn sum;\n}`, [
            '**public static int** - Modifiers and return type', '**addNumbers** - Method name',
            '**(int a, int b)** - Parameter list', 'Method body containing statements and return'
        ], 'Components of a Java method'),
    ]}), ...table(
    ['Component', 'Definition', 'Example'],
    [['Access modifier', 'Controls where the method can be accessed.', '`public`'],
    ['`static`', 'Makes the method belong to the class rather than an individual object.', '`static`'],
    ['Return type', 'Specifies the type of value returned by the method.', '`int`'],
    ['Method name', 'Identifies the method.', '`addNumbers`'],
    ['Parameters', 'Variables that receive input values.', '`int a, int b`'],
    ['Method body', 'Contains the instructions executed by the method.', '`int sum = a + b;`'],
    ['`return` statement', 'Sends a result back to the caller.', '`return sum;`']], [
        '**Important:** A method with a `void` return type does not return a value. A method with another return type must return a compatible value.',
        'The method signature consists primarily of the method name and parameter types. The return type is not part of the method signature used for overloading.'
    ])
}, TDList('Types of Java Methods', 'Java methods can be classified according to their purpose, parameters, return values, and how they are accessed.', [
    {...TDE('A. Predefined (Built-in) Methods', 'Predefined methods are methods already provided by Java\'s standard libraries. Programmers can use them without writing their internal implementation.', {
        syntaxes: [codeSyntax(`objectName.methodName(arguments);`), codeSyntax(`ClassName.methodName(arguments);`, '', 'For static library methods')],
        ...codeExample(java(`System.out.println("Hello");\n\n\t\tint maximum = Math.max(10, 20);\n\t\tSystem.out.println(maximum);`), [
            '`println()` is a predefined method of the `PrintStream` class.',
            '`Math.max()` is a predefined static method of the `Math` class.',
            '`Math.max(10, 20)` returns the larger number, which is `20`.'
        ]), ...outputExample(`Hello\n20`)
    }), ...table(
        ['Method', 'Purpose'],
        [['`Math.sqrt()`', 'Calculates the square root.'],
        ['`Math.pow()`', 'Calculates a number raised to a power.'],
        ['`Math.max()`', 'Returns the larger of two values.'],
        ['`Math.min()`', 'Returns the smaller of two values.'],
        ['`String.length()`', 'Returns the length of a string.'],
        ['`String.toUpperCase()`', 'Converts a string to uppercase.'],
        ['`String.toLowerCase()`', 'Converts a string to lowercase.'],
        ['`String.charAt()`', 'Retrieves a character at a specified index.'],
        ['`String.equals()`', 'Compares string contents.'],], null, 'Other examples of predefined methods'
    )}, TDE('B. User-Defined Methods', 'User-defined methods are methods created by programmers to perform specific tasks according to the requirements of a program.', {
        ...syntax(`accessModifier returnType methodName(parameters) {\n\t// User-defined instructions\n}`),
        ...codeExample(java(`displayMessage();`, '', `public static void displayMessage() {\n\t\tSystem.out.println("Welcome to Java Programming!");\n\t}`), [
            '`displayMessage()` is created by the programmer.', 'It displays a welcome message.',
            'The `main()` method calls `displayMessage()`.', 'The method executes its instructions when invoked.'
        ]), ...outputExample(`Welcome to Java Programming!`)
    })
]), TDList('Types of Methods Based on Parameters and Return Values', 'There are four common method combinations based on whether a method accepts parameters and whether it returns a value.', [
    TDE('A. Method Without Parameters and Without Return Value', 'A method that does not receive any input and does not return a result.', {
        ...syntax(`void methodName() {\n\t// Statements\n}`),
        ...codeExample(java(`greet();`, '', `public static void greet() {\n\t\tSystem.out.println("Good morning!");\n\t}`), [
            '`void` means the method does not return a value.', '`greet()` does not accept parameters.',
            'It directly displays a message.', 'The method is executed when called from `main()`.'
        ]), ...outputExample(`Good morning!`)
    }), TDE('B. Method With Parameters and Without Return Value', 'A method that receives input values but does not return a result.', {
        ...syntax(`void methodName(dataType parameter) {\n\t// Statements\n}`),
        ...codeExample(java(`displayName("John");`, '', `public static void displayName(String name) {\n\t\tSystem.out.println("Hello, " + name);\n\t}`), [
            '`String name` is the parameter.', '`"John"` is the argument passed to the method.',
            'The method receives the argument and displays it.', '`void` indicates that no value is returned.'
        ]), ...outputExample(`Hello, John`)
    }), TDE('C. Method Without Parameters but With Return Value', 'A method that does not receive input but returns a value to the calling method.', {
        ...syntax(`returnType methodName() {\n\treturn value;\n}`),
        ...codeExample(java(`int number = getNumber();\n\n\t\tSystem.out.println(number);`, '', `public static int getNumber() {\n\t\treturn 100;\n\t}`), [
            '`int` indicates that the method returns an integer.', '`getNumber()` does not accept parameters.',
            '`return 100` sends the value `100` back to the caller.', 'The returned value is stored in the `number` variable.'
        ]), ...outputExample(`100`)
    }), TDE('D. Method With Parameters and With Return Value', 'A method that receives input values, processes them, and returns a result.', {
        ...syntax(`returnType methodName(parameters) {\n\t// Statements\n\treturn value;\n}`),
        ...codeExample(java(`int result = add(10, 20);\n\t\tSystem.out.println(result);`, '', `public static int add(int a, int b) {\n\t\treturn a + b;\n\t}`)), ...outputExample(`30`, [
            '`add()` accepts two integer parameters.', '`10` and `20` are passed as arguments.', 'The method adds the two values.',
            '`return sum` sends the result back.', '`result` stores the returned value.', '`println()` displays `30`.'
        ])
    }), {title: 'Summary of the Four Method Combinations', ...table(['Method type', 'Parameters', 'Return value'],
        [['A', 'No', 'No'], ['B', 'Yes', 'No'], ['C', 'No', 'Yes'], ['D', 'Yes', 'Yes']], [ // Quick identification guide
            '**No parameters** - Empty parentheses `()`', '**With parameters** - Contains input variables', '**No return** - Uses `void`', '**With return** - Uses a return type and `return`'
        ]
    )}
]), TDList('Methods Based on How They Are Accessed', '', [
    TDSCOE('A. Static Methods', [
        'A static method is a method that belongs to the class rather than to individual objects.', 'It can be called using the class name without creating an object.'
    ], `static returnType methodName(parameters) {\n\t// Statements\n}`, java(`int result = Calculator.multiply(5, 4);\n
\t\tSystem.out.println(result);`, '', `public static int multiply(int a, int b) {
\t\treturn a * b;
\t}`, 'Calculator'), `20`, [
        '`static` declares a class method.', '`multiply()` belongs to the `Calculator` class.',
        '`Calculator.multiply(5, 4)` calls the method using the class name.', 'No object needs to be created.'
    ]), TDSCOE('B. Instance Methods (Non-Static Methods)', [
        'An instance method is a method associated with an object of a class.', 'It must be called through an object instance.'
    ], `returnType methodName(parameters) {\n\t// Statements\n}`, java(`Student student = new Student();\n
\t\tstudent.displayInfo();`, '', `public void displayInfo() {\n\t\tSystem.out.println("Student Information");\n\t}`, 'Student'), `Student Information`, [
        '`displayInfo()` is an instance method because it is not declared `static`.', '`new Student()` creates an object.',
        '`student` stores the object reference.', '`student.displayInfo()` invokes the instance method.'
    ]), {title: 'Static vs. Instance Methods', ...table(
        ['Static method', 'Instance method'],
        [['Belongs to a class.', 'Belongs to an object.'],
        ['Declared using `static`.', 'Does not use `static`.'],
        ['Can be called using the class name.', 'Called using an object reference.'],
        ['Does not have access to `this`.', 'Can use `this`.'],
        ['Cannot directly access instance members without an object.', 'Can access instance members of its object.'],]
    )
}]), TDSCOE('Method Overloading', [
    'Method overloading is a Java feature that allows multiple methods in the same class to have the same name but different parameter lists.',
    <>Methods can be overloaded by changing:<ul><li>The number of parameters.</li><li>The data types of parameters.</li><li>The order of parameter types.</li></ul></>
], `returnType methodName(int a) {\n\t// Statements\n}\n
returnType methodName(int a, int b) {\n\t// Statements\n}\n
returnType methodName(double a) {\n\t// Statements\n}`, java(`System.out.println(add(5, 10));
\t\tSystem.out.println(add(5, 10, 15));
\t\tSystem.out.println(add(2.5, 3.5));`, '', `public static int add(int a, int b) {\n\t\treturn a + b;\n\t}\n
\tpublic static int add(int a, int b, int c) {\n\t\treturn a + b + c;\n\t}\n
\tpublic static double add(double a, double b) {\n\t\treturn a + b;\n\t}`, 'Calculator'), `15\n30\n6.0`, [
    'The first `add()` accepts two integers.',
    'The second `add()` accepts three integers.',
    'The third `add()` accepts two double values.',
    'Java determines which method to execute based on the supplied arguments.',
    '**Important:** Changing only the return type does not create a valid overloaded method. The parameter lists must differ.'
]), {...TDE('Method Overriding', [
    'Method overriding occurs when a subclass provides its own implementation of an inherited instance method from its superclass.',
    'It is an important feature of object-oriented programming and supports runtime polymorphism.'
    ], {
    ...syntax(`class Parent {\n\tvoid methodName() {\n\t\t// Parent implementation\n\t}\n}\b\nclass Child extends Parent {\n\t@Override\n\tvoid methodName() {\n\t\t// Child implementation\n\t}\n}`),
    ...codeExample(java(`Dog dog = new Dog();\n\t\tdog.makeSound();`, `class Animal {\n\tvoid makeSound() {\n\t\tSystem.out.println("Animal makes a sound");\n\t}\n}\n
class Dog extends Animal {\n\t@Override\n\tvoid makeSound() {\n\t\tSystem.out.println("Dog barks");\n\t}\n}`), [
        '`Animal` is the parent class.', '`Dog` inherits from `Animal` using `extends`.', 'Both classes contain a method named `makeSound()`.',
        'The `Dog` class overrides the inherited method.', 'Calling `makeSound()` on a `Dog` object executes the child\'s implementation.'
    ]), ...outputExample(`Dog barks`)}), ...table(
        ['Overloading', 'Overriding'],
        [['Usually occurs within the same class.', 'Requires inheritance or an interface implementation relationship.'],
        ['Same method name, different parameter lists.', 'Same method signature for the inherited instance method.'],
        ['Supports compile-time method selection.', 'Supports runtime polymorphism.'],
        ['Does not require inheritance.', 'Involves inheritance or implementation.']], null, 'Overloading vs. Overriding')
}, {...TDSCOE('Recursive Methods', [
        'A recursive method is a method that calls itself to solve a problem.',
        'A recursive method needs a **base case** to stop the repeated calls. Without a proper stopping condition, it can continue until the program encounters a stack overflow.'
    ], `returnType methodName(parameters) {\n\tif (baseCondition) {\n\t\treturn value;\n\t}\n\treturn methodName(updatedParameters);\n}`, 
    java(`System.out.println(factorial(5));`, '', `// Calculate the factorial of a number\n\t\tpublic static int factorial(int n) {
\t\tif (n == 1) {\n\t\t\treturn 1;\n\t\t}\n\t\treturn n * factorial(n - 1);
    }`), `120`, [
        'The factorial of 5 is calculated as: `5! = **5 x 4 x 3 x 2 x 1**`',
        'The method repeatedly calls itself with a smaller number until it reaches the base case.'
    ]), ...table(
        ['Method call', 'Calculation'],
        [['`factorial(5)`', '5 × factorial(4)'],
        ['`factorial(4)`', '4 × factorial(3)'],
        ['`factorial(3)`', '3 × factorial(2)'],
        ['`factorial(2)`', '2 × factorial(1)'],
        ['`factorial(1)`', 'Returns 1']], 'The final result is `120`.'
    )
}, TDE('Methods With Variable-Length Arguments (Varargs)', [
    'A varargs method accepts a variable number of arguments of the same declared type.',
    'It allows programmers to pass zero or more arguments without creating an array manually.'
    ], {
    syntaxes: [
        codeSyntax(`returnType methodName(dataType... parameterName) {\n\t// Statements\n}`), 
        codeSyntax(`public static void display(String name, int... scores) {\n\t// Valid\n}`, <>Important rules:<ul>
        <li>A method can have only one varargs parameter.</li>
        <li>The varargs parameter must be the last parameter.</li>
        <li>It can accept zero or more arguments.</li>
    </ul></>)
    ],
    ...codeExample(java(`System.out.println(calculateSum(10, 20));
\t\tSystem.out.println(calculateSum(10, 20, 30));
\t\tSystem.out.println(calculateSum(5, 10, 15, 20));`, '', `public static int calculateSum(int... numbers) {\n\t\tint sum = 0;\n\n\t\tfor (int number : numbers) {\n\t\t\tsum += number;\n\t\t}\n\t\treturn sum;\n\t}`), [
        '`int... numbers` declares a variable-length integer parameter.', 'The enhanced `for` loop processes every supplied number.',
        '`sum += number` adds each number to the total.', 'The method returns the calculated sum.'
    ]), ...outputExample(`30\n60\n50`)
}), TDSCOE('Access Modifiers in Java Methods', [
    'Access modifiers determine the visibility and accessibility of methods within a Java program. Java provides four access levels.',
    <><ul>
        <li><b>`public`:</b> Accessible from any class, subject to normal module and package visibility rules.</li>
        <li><b>`private`:</b> Accessible only within the declaring class.</li>
        <li><b>`protected`:</b> Accessible within the same package and through inheritance under Java's protected-access rules.</li>
        <li><b>Default (no modifier):</b> Accessible within the same package.</li>
    </ul></>
    ], ``, java(`Student student = new Student();\n\n\t\tstudent.publicMethod();\n\t\tstudent.privateMethod();\n\t\tstudent.protectedMethod();\n\t\tstudent.defaultMethod();`, 
'', `public void publicMethod() {\n\t\tSystem.out.println("Public method");\n\t}\n
\tprivate void privateMethod() {\n\t\tSystem.out.println("Private method");\n\t}\n
\tprotected void protectedMethod() {\n\t\tSystem.out.println("Protected method");\n\t}\n
\tvoid defaultMethod() {\n\t\tSystem.out.println("Default method");\n\t}`, 'Student'), 
`Public method\nPrivate method\nProtected method\nDefault method`, 'All four methods can be accessed inside the `Student` class itself. However, their accessibility differs when other classes attempt to call them.'
), TDE(
    'The `return` Statement in Java Methods', 'The `return` statement terminates the execution of a method and, when applicable, sends a value back to the calling code.', [{
        syntaxes: [
            codeSyntax(`return value;`),
            codeSyntax(`return;`, 'The second form is an optional early exit from a `void` method.', 'For methods that do not return values')
        ], description: 'Returning an Integer', 
        ...codeExample(java(`int age = getAge();\n\t\tSystem.out.println(age);`, '', `public static int getAge() {\n\t\treturn 20;\n\t}`)), 
        ...outputExample(`20`, 'The `getAge()` method returns the integer `20`, which is stored in the `age` variable.')
    }, {description: 'Returning a String', 
        ...codeExample(java(`String name = getName();\n\t\tSystem.out.println(name);`, '', `public static String getName() {\n\t\treturn "John";\n\t}`)), 
        ...outputExample(`John`, 'The method returns a String value rather than an integer.')
    }, {description: 'Returning a Boolean', 
        ...codeExample(java(`System.out.println(isPassed(85));`, '', `public static boolean isPassed(int grade) {\n\t\treturn grade >= 75;\n\t}`)), 
        ...outputExample(`true`, 'The method checks whether the grade is at least 75. Since 85 satisfies the condition, it returns `true`.')
    }]
), {...TDSCOE('Parameters vs. Arguments', [
        'These two terms are closely related but have different meanings.',
        '**Parameter:** A variable declared in a method definition that receives an input value.',
        '**Argument:** The actual value supplied when calling a method.'
    ], ``, java(`greet("Maria");`, '', `public static void greet(String name) {\n\t\tSystem.out.println("Hello, " + name);\n\t}`), `Hello, Maria`, 
    ['**`public static void greet(String name)`** - Here, `String name` is the parameter.', '**`greet("Maria");`** - Here, `"Maria"` is the argument.']
), ...table(
        ['Parameter', 'Argument'],
        [['Declared in the method definition.', 'Supplied during method invocation.'],
        ['Receives the input.', 'Provides the input.'],
        ['Example: `int number`', 'Example: `100`']], [ // Important concept: Java is pass-by-value
            'Java passes arguments by value. For primitive types, the method receives a copy of the value. For objects, the method receives a copy of the object reference.',
            'This distinction matters when modifying variables or objects inside methods.'
        ]
    )
}, TDE('The `main()` Method in Java', 'The `main()` method is the conventional entry point used by the Java launcher to start a standard Java application.', {
        ...syntax(`public static void main(String[] args) {\n\t// Program statements\n}`, [
            '**`public`** - Makes the method accessible to the Java launcher.',
            '**`static`** - Allows the method to be invoked without creating an object.',
            '**`void`** - Indicates that the method does not return a value.',
            '**`main`** - The conventional entry-point method name.',
            '**`String[]`** - Declares an array of String arguments.',
            '**`args`** - Variable name for command-line arguments.',
        ]), ...codeExample(java(`System.out.println("Java Program Started");\n\t\tdisplay();`, '', `public static void display() {\n\t\tSystem.out.println("Welcome!");\n\t}`)), 
        ...outputExample(`Java Program Started\nWelcome!`, [
            'Java starts executing the application through `main()`.', 'The first message is displayed.', '`display()` is invoked.', 'The second message is displayed.'
        ])
    }
), {...TDE('Complete Java Methods Example', 'Create a student grading program using different types of methods.', {
        ...codeExample(java(`displayTitle();\n\t\tdisplayStudent("Maria");\n\n\t\tdouble average = calculateAverage(90, 85, 95);\n\n\t\tSystem.out.println("Average: " + average);\n\t\tSystem.out.println("Remark: " + getRemark(average));`, 
            '', `// Method without parameters and return value
\tpublic static void displayTitle() {
\t\tSystem.out.println("STUDENT GRADING SYSTEM");
\t}\n
\t// Method with parameters and no return value
\tpublic static void displayStudent(String name) {
\t\tSystem.out.println("Student: " + name);
\t}\n
\t// Method with parameters and return value
\tpublic static double calculateAverage(
\t\tdouble grade1,
\t\tdouble grade2,
\t\tdouble grade3
\t) {
\t\treturn (grade1 + grade2 + grade3) / 3;
\t}\n
\t// Method with a parameter and return value
\tpublic static String getRemark(double average) {
\t\tif (average >= 75) {
\t\t\treturn "PASSED";
\t\t} else {
\t\t\treturn "FAILED";
\t\t}
\t}`, 'StudentGrade')), ...outputExample(`STUDENT GRADING SYSTEM\nStudent: Maria\nAverage: 90.0\nRemark: PASSED`)
    }), ...table(
        ['Method', 'Purpose', 'Method type'],
        [['`displayTitle()`', 'Displays the program title.', 'No parameters, no return'],
        ['`displayStudent()`', "Displays the student's name.", 'With parameters, no return'],
        ['`calculateAverage()`', 'Calculates the average grade.', 'With parameters, with return'],
        ['`getRemark()`', 'Determines whether the student passed.', 'With parameters, with return'],
        ['`main()`', 'Executes the program.', 'Main method']], [
            '**Calculation:** Average = `90 + 85 + 95 / 3 = **90**`',
            'Since the average is greater than or equal to 75, the program displays `PASSED`.'
        ], 'Explanation of the program'
    )
}, {
    ...TD('Java Methods Quick Reference Cheat Sheet', 'This table summarizes the most important method concepts and syntaxes.'), ...table(
        ['Concept', 'Syntax / Example', 'Purpose'],
        [['Method declaration', '`void greet() { }`', 'Defines a method.'],
        ['Method invocation', '`greet();`', 'Calls a method.'],
        ['No parameters', '`void greet()`', 'Does not receive input.'],
        ['With parameters', '`void greet(String name)`', 'Receives input.'],
        ['No return value', '`void display()`', 'Does not return a result.'],
        ['With return value', '`int getAge()`', 'Returns a value.'],
        ['Static method', '`static void display()`', 'Belongs to the class.'],
        ['Instance method', '`void display()`', 'Belongs to an object.'],
        ['Method overloading', '`add(int a, int b)`', 'Same name, different parameters.'],
        ['Method overriding', '`@Override`', 'Provides a subclass implementation.'],
        ['Recursive method', '`factorial(n - 1)`', 'Calls itself.'],
        ['Varargs', '`int... numbers`', 'Accepts variable arguments.'],
        ['Return statement', '`return result;`', 'Returns a value.'],
        ['Main method', '`public static void main(String[] args)`', 'Standard application entry point.'],]
    )
}, {
    title: 'Important Java Method Differences', ...table(
        ['Comparison', 'Main difference'],
        [['Declaration vs. Invocation', 'Defining a method vs. executing a method.'],
        ['Built-in vs. User-defined', 'Provided by Java libraries vs. created by programmers.'],
        ['Static vs. Instance', 'Class-associated vs. object-associated.'],
        ['Parameter vs. Argument', 'Declared input variable vs. actual supplied value.'],
        ['`void` vs. Return type', 'No returned value vs. a specified returned value.'],
        ['Overloading vs. Overriding', 'Different parameter lists vs. redefining an inherited method.'],
        ['Recursion vs. Iteration', 'Repeated method calls vs. repeated execution through loops.']]
    )
}, {
    title: 'Best Practices When Creating Java Methods', definitionsOrderly: [
        '**Use descriptive method names.** Choose names that explain the method\'s purpose, such as `calculateTotal()` or `displayStudentInfo()`.',
        '**Follow camelCase naming conventions.** Start method names with lowercase letters and capitalize subsequent words.',
        '**Keep methods focused.** Each method should ideally perform one clearly defined task.',
        '**Avoid unnecessary repetition.** Reuse existing methods instead of duplicating code.',
        '**Use appropriate return types.** Choose `void`, `int`, `double`, `String`, or other suitable types based on the required result.',
        '**Use parameters appropriately.** Pass information into methods instead of relying unnecessarily on global or shared variables.',
        '**Use access modifiers properly.** Restrict access to methods that should not be available outside their intended scope.',
        '**Avoid excessive recursion.** Use iteration when it provides a simpler or more efficient solution.',
        '**Validate input when necessary.** Prevent unexpected values from producing incorrect results.',
        '**Write readable and maintainable code.** Use proper indentation, meaningful names, and comments when needed.'
    ]
}, links([
    '[Oracle Java Tutorials – Defining Methods](https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html?utm_source=chatgpt.com) — Method declaration, components, signatures, and overloading.',
    '[Oracle Java Tutorials – Passing Information to a Method](https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html?utm_source=chatgpt.com) — Parameters, arguments, and variable-length arguments.',
    '[Java Language Specification – Classes and Methods](https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-8.html?utm_source=chatgpt.com) — Official Java language rules for method declarations, static methods, and instance methods.',
    '[Baeldung – Methods in Java](https://www.baeldung.com/JAVA-METHODS?utm_source=chatgpt.com) — Additional explanations and examples of Java methods.',
    '[Oracle Java API – Method Class](https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/reflect/Method.html?utm_source=chatgpt.com) — Java method reflection reference.'
])]
