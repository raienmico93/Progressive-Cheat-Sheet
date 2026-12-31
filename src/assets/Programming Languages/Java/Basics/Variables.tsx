import { type Components } from "../../../../components/Documentation"
import { code, codeExample, codeSyntax, java, keyTakeways, links, output, outputExample, syntax, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable"

export const JavaVariables: Components[] = [TDE('What are the Java Variables?', [
    'A **variable in Java** is a named storage location in a computer\'s memory that holds a value which can be accessed and, in most cases, changed while a program is running.',
    <>Every Java variable has a data type that determines:<ul>
    <li>What kind of value it can store.</li>
    <li>What operations can be performed on it.</li>
    <li>What range of values it can represent.</li>
    </ul></>,
    'Java is a **statically typed programming language**, meaning variables must have a declared type before they can be used.',
    'A variable allows a program to store and reuse information instead of repeatedly writing the same values.',
    'According to the Java Language Specification, variables are typed storage locations that hold primitive values or references to objects.'
], {
        ...codeExample(`int age = 20;`, [
        '`int` specifies the variable\'s data type.',
        '`age` is the variable\'s name.',
        '`=` is the assignment operator.',
        '`20` is the value assigned to the variable.',
        '`;` terminates the statement.'
        ])
    }
), TDList('Basic Java Variable Syntax', '', [
    TDSCOE('Variable Declaration', 'Variable declaration is the process of introducing a variable by specifying its data type and name.', 
        codeSyntax(`dataType variableName;`, [
        '**`dataType`** - Specifies the kind of data the variable can store.',
        '**`variableName`** - Identifies the variable.',
        '**`;`** - Marks the end of the statement.'
        ]), ``, output(``, 'There is no direct output because the code only declares a variable.'), 
        'The statement declares a variable named `age` with the data type `int`. Since it is a local variable, it must be assigned a value before it can be used.', 
    ), TDSCOE('Variable Initialization', 'Initialization is the process of assigning an initial value to a variable when it is declared.', 
        `dataType variableName = value;`, `int age = 20;\n\nSystem.out.println(age);`, '20', 
        'The variable `age` is declared as an integer and initialized with the value `20`. The `println()` method displays its value.'
    ), TDSCOE('Variable Assignment', 'Assignment is the process of giving a value to an already declared variable or changing its existing value.', 
        `variableName = newValue;`, `int age = 18;\n\nage = 20;\n\nSystem.out.println(age);`, '20', [
        'The variable `age` is initially assigned `18`.',
        'The next statement changes its value to `20`.',
        '`println()` displays the updated value.']
    )
]), TDList('Types of Java Data Types Used in Variables', <>Java data types are divided into two major categories:<ol>
        <li>Primitive Data Types: Store basic values directly.<ul>
        <li>byte</li><li>short</li><li>int</li><li>long</li><li>float</li><li>double</li><li>char</li><li>boolean</li>
        </ul></li>
        <li>Reference Data Types: Store references to objects rather than the object data itself.<ul>
        <li>String</li><li>Arrays</li><li>Classes and objects</li><li>Interfaces</li>
        </ul></li>
    </ol></>, [{
        ...TDSCOE('Primitive Data Types', 'Primitive data types are the eight built-in data types in Java that store simple values.', ``,
            java(`byte age = 20;\n\t\tshort year = 2026;\n\t\tint number = 100;\n\t\tlong population = 8000000L;\n\n\t\tfloat price = 19.5f;\n\t\tdouble grade = 95.75;\n\n\t\tchar letter = 'A';\n\t\tboolean isActive = true;\n
\t\tSystem.out.println(age);\n\t\tSystem.out.println(year);\n\t\tSystem.out.println(number);\n\t\tSystem.out.println(population);
\t\tSystem.out.println(price);\n\t\tSystem.out.println(grade);\n\t\tSystem.out.println(letter);\n\t\tSystem.out.println(isActive);`), 
        `20\n2026\n100\n8000000\n19.5\n95.75\nA\ntrue`, [//Each variable stores a different kind of primitive value.
        '`byte`, `short`, `int`, and `long` store integer values.',
        '`float` and `double` store decimal or floating-point values.',
        '`char` stores a single UTF-16 code unit.',
        '`boolean` stores either `true` or `false`.',
        'Important: The `L` suffix identifies a long literal, while the `f` suffix identifies a float literal.']
        ), ...table(
        ['Data type', 'Description', 'Example'],
        [['byte', '8-bit integer', 'byte age = 20;'],
        ['short', '16-bit integer', 'short year = 2026;'],
        ['int', '32-bit integer', 'int number = 100;'],
        ['long', '64-bit integer', 'long population = 8000000L;'],
        ['float', '32-bit floating-point number', 'float price = 19.5f;'],
        ['double', '64-bit floating-point number', 'double grade = 95.75;'],
        ['char', 'Single UTF-16 code unit', "char letter = 'A';"],
        ['boolean', 'True or false value', 'boolean isActive = true;'],], '', 'Java has eight primitive data types:'
    )}, {
        ...TDE('Reference Data Types', [
        'Reference data types are types whose variables hold references to objects or arrays rather than directly storing the object\'s contents.',
        'Common examples include `String`, arrays, and objects created from classes.'
        ], [{description: 'String Variable', codeExamples: [
                code(`String variableName = "value";`, '', 'Syntax'),
                code(`String name = "John";\n\nSystem.out.println(name);`, '', 'Example')
            ], ...outputExample(`John`, [
            '`String` specifies the reference type.',
            '`name` is the variable name.',
            '`"John"` is the string value.',
            '`println()` displays the string.'
            ])
        }, {description: 'Array Variable', codeExamples: [
                code(`dataType[] arrayName = {value1, value2, value3};`, '', 'Syntax'),
                code(`int[] numbers = {10, 20, 30};\n
System.out.println(numbers[0]);
System.out.println(numbers[1]);
System.out.println(numbers[2]);`, '', 'Example')
            ], ...outputExample(`10\n20\n30`, [
            '`int[]` declares an integer array.',
            '`numbers` is the array variable.',
            '`{10, 20, 30}` initializes the array.',
            'Array indexing starts at `0`.',
            '`numbers[0]` retrieves the first element.'
            ])
        }, {description: 'Object Variable',
            ...codeExample(java(`Student student = new Student();\n\n\t\tSystem.out.println(student.name);`, `class Student {\n\tString name = "John";\n}`)),
            ...outputExample(`John`, [
            '`Student` is a class.',
            '`student` is a reference variable.',
            '`new Student()` creates a Student object.',
            '`student.name` accesses the object\'s `name` field.'
            ])
        }])
    }]
), TDList('Types of Variables in Java', [
    'Java has several kinds of variables based on where they are declared and how they are used.',
    <>The main kinds commonly taught in introductory Java programming are:<ol>
    <li>Local variables</li><li>Instance variables</li><li>Static variables (class variables)</li><li>Parameters</li>
    </ol></>, 'The Java Language Specification also identifies other categories, including array components, exception parameters, and pattern variables.'
    ], [
        TDSCOE('Local Variables', 'A local variable is a variable declared inside a method, constructor, or block of code. It can only be accessed within its applicable scope.', 
            `dataType variableName = value;`, java(`int age = 20;\n\t\tSystem.out.println(age);`),
            `20`, [
            '`age` is a local variable because it is declared inside the `main()` method.',
            'It can be accessed within its scope.',
            'It cannot be accessed directly outside that method.',
            'Local variables must be initialized before they are used.'
            ]
        ), TDSCOE('Instance Variables', 'An instance variable is a variable declared inside a class but outside its methods, constructors, and initialization blocks. Each object has its own copy of an instance variable.', 
            `class ClassName {\n\tdataType variableName = value;\n}`, 
            java(`Student student = new Student();\n
\t\tSystem.out.println(student.name);
\t\tSystem.out.println(student.age);`, `class Student {\n\tString name = "John";\n\tint age = 20;\n}`),
            output(`John\n20`, [
            '`name` and `age` are instance variables.',
            'They belong to the `Student` class.',
            '`new Student()` creates a Student object.',
            'The dot operator (`.`) accesses the object\'s variables.'
            ]), 'Each Student object can have different values for `name` and `age`.'
        ), TDSCOE('Static Variables (Class Variables)', 'A static variable is a variable declared inside a class using the `static` keyword. It belongs to the class itself rather than to individual objects.', 
            `static dataType variableName = value;`, java(`System.out.println(Student.school);`, `class Student {\n\tstatic String school = "ABC University";\n}`),
            output(`ABC University`, [
            '`static` identifies the variable as a class variable.',
            '`school` is shared by all instances of the Student class.',
            '`Student.school` accesses the variable using the class name.'
            ]), 'Unlike instance variables, a static variable has one shared class-level value.'
        ), {...TDSCOE('Parameter Variables', 'A parameter variable is a variable declared in a method or constructor declaration. It receives a value when the method or constructor is called.', 
            `returnType methodName(dType paramName) {\n\t// Statements\n}`, java(`greet("John");`, '', `static void greet(String name) {\n\t\tSystem.out.println("Hello, " + name);\n\t}`),
            `Hello, John`, [
            '`String name` is the parameter.',
            '`"John"` is the argument supplied when calling the method.',
            'The parameter receives the argument\'s value.',
            'The method uses the parameter to display a greeting.'
            ]
        ), ...table(
        ['Variable type', 'Declaration location', 'Main purpose'],
        [['Local', 'Inside a method or block', 'Temporary information'],
        ['Instance', 'Inside a class, outside methods', 'Object-specific information'],
        ['Static', 'Inside a class with static', 'Shared class information'],
        ['Parameter', 'Inside a method or constructor declaration', 'Receives passed information']],
        '', 'Comparison of Java Variable Types')}
    ]
), TDE('Java Variables Using the `final` Keyword', [
        'The `final` keyword is used to declare a variable that can only be assigned once.',
        'Once a final variable has been assigned a value, that variable cannot be reassigned.'
    ], [
        {...syntax(`final dataType VARIABLE_NAME = value;`), 
        ...codeExample(java(`final double PI = 3.14159;\n\n\t\tSystem.out.println(PI);`)),
        ...outputExample(`3.14159`, ['`final` prevents reassignment.', '`double` identifies the data type.', '`PI` is the variable name.', '`3.14159` is its assigned value.']),
        }, {description: 'The following code produces a compilation error',
        ...codeExample(`final int age = 20;\n\nage = 25;`, [
        '**Reason:** A final variable cannot be reassigned after its initial assignment.',
        '**Important:** A final reference variable cannot be made to refer to another object, but the state of the referenced object may still be changed if that object is mutable.'
        ])}
    ]
), TDList('Java Variable Naming Rules', 'Variable naming rules are guidelines and restrictions that determine how programmers can name variables in Java.', 
    [{title: 'Naming Rules', ...table(
    ['Rule', 'Description', 'Example'],
    [['Must begin with a letter, underscore, or dollar sign', 'Numbers cannot be the first character.', 'age, _number, $price'],
    ['Cannot contain spaces', 'Separate words using camelCase.', 'studentName'],
    ['Cannot use Java keywords', 'Reserved words cannot be variable names.', 'int, class, public are invalid'],
    ['Case-sensitive', 'Uppercase and lowercase letters are different.', 'age and Age'],
    ['Can contain numbers', 'Numbers are allowed after the first character.', 'student1'],
    ['Can contain underscores', 'Underscores can separate words.', 'student_age'],]
)}, TDE('Valid Variable Names', '', {
    ...codeExample(`int age = 20;\nString studentName = "John";\ndouble totalPrice = 150.50;\nint student1 = 100;\nboolean isActive = true;`, 'All these variable names are valid.')
}), TDE('Invalid Variable Names', '', {
    ...codeExample(`int 1age = 20;          // Starts with a number
String student name;    // Contains a space
int class = 10;         // Uses a Java keyword
double total-price;     // Contains a hyphen`, 'These examples produce compilation errors.')
}), {
    ...TDE('Java Variable Naming Convention', [
        'Java commonly uses **camelCase** for variable names.',
        'In camelCase, the first word begins with a lowercase letter, and each subsequent word begins with an uppercase letter.'
    ], {...codeExample(`final double MAX_PRICE = 1000.00;`, 'For constants, programmers commonly use uppercase letters with underscores.')}), 
    ...table(
        ['Recommended', 'Not recommended'],
        [['studentName', 'StudentName'],['totalPrice', 'total_price'],['firstNumber', 'First_Number'],['isAvailable', 'ISAVAILABLE']]
    )
}]), {...TDSCOE('Variable Scope in Java', 'Variable scope refers to the part of a program where a variable can be accessed or used.', ``, 
    java(`int age = 20;\n\n\t\tif (age >= 18) {\n\t\t\tint number = 100;\n\t\t\tSystem.out.println(number);\n\t\t}\n\n\t\tSystem.out.println(age);`), 
    `100\n20`, [
    '`age` is declared inside `main()`, so it can be accessed throughout the remaining applicable method scope.',
    '`number` is declared inside the `if` block.',
    '`number` can only be accessed inside that block.',
    'Attempting to access `number` outside the block results in a compilation error.'
    ]), ...table(
        ['Variable', 'Scope'],
        [['Local variable', 'Enclosing method or block'],
        ['Instance variable', 'Accessible through an object, subject to access control'],
        ['Static variable', 'Associated with the class, subject to access control'],
        ['Parameter', 'Body of its method or constructor']], '', 'Variable Scope Comparison'
    )
}, {
    ...TDE('Default Values of Java Variables', [
        'Default values are automatically assigned by Java to instance and static variables when they are not explicitly initialized.',
        'However, local variables do not receive automatic default values and must be initialized before use.'
    ], {
        ...codeExample(java(`Main obj = new Main();\n
\t\tSystem.out.println(obj.age);
\t\tSystem.out.println(obj.grade);
\t\tSystem.out.println(obj.active);
\t\tSystem.out.println(obj.name);`, '', `int age;\n\tdouble grade;\n\tboolean active;\n\tString name;`)),
        ...outputExample(`0\n0.0\nfalse\nnull`, 'Since these are instance variables, Java automatically assigns their default values when the object is created.')
    }), ...table(
    ['Data type', 'Default value'],
    [['`byte`', '`0`'],
    ['`short`', '`0`'],
    ['`int`', '`0`'],
    ['`long`', '`0L`'],
    ['`float`', '`0.0f`'],
    ['`double`', '`0.0d`'],
    ['`char`', "`'\\u0000'`"],
    ['`boolean`', '`false`'],
    ['Reference types', '`null`']])
}, TDList('Java Variable Type Conversion', [
    'Type conversion is the process of converting a value from one data type to another.',
    'There are two common types of primitive type conversion.'], [
    TDSCOE('Widening Casting (Automatic Conversion)', 'Widening casting converts a smaller compatible primitive type into a larger type automatically.', 
    `largerDataType variableName = smallerValue;`, java(`int number = 100;\n\n\t\tdouble decimal = number;\n\n\t\tSystem.out.println(decimal);`), 
    `100.0`, 'Java automatically converts the integer value `100` into the double value `100.0`.'
    ), TDSCOE('Narrowing Casting (Manual Conversion)', 'Narrowing casting converts a larger primitive type into a smaller type using an explicit cast.', 
    `smallerDataType variableName = (smallerDataType) value;`, java(`double number = 95.75;\n\n\t\tint result = (int) number;\n\n\t\tSystem.out.println(result);`), 
    `95`, [
    '`double` stores a decimal value.',
    '`(int)` explicitly converts the value into an integer.',
    'The decimal portion is discarded rather than rounded.',
    'The resulting value is `95`.'])
    ]
), {...TDSCOE('Complete Java Variables Example', 'Create a simple student information program using different types of variables.', ``,
    java(`// Local variables\n\t\tint grade = 95;\n\t\tdouble average = 94.5;\n\t\tboolean passed = true;\n
\t\t// Create an object\n\t\tMain student = new Main();\n
\t\t// Display information
\t\tSystem.out.println("Student Information");
\t\tSystem.out.println("-------------------");\n
\t\tSystem.out.println("School: " + school);
\t\tSystem.out.println("Name: " + student.studentName);
\t\tSystem.out.println("Age: " + student.age);
\t\tSystem.out.println("Grade: " + grade);
\t\tSystem.out.println("Average: " + average);
\t\tSystem.out.println("Passed: " + passed);`, ``, `// Static variable\n\tstatic String school = "ABC University";\n\n\t// Instance variables\n\tString studentName = "John";\n\tint age = 20;`),
    `Student Information\n-------------------\nSchool: ABC University\nName: John\nAge: 20\nGrade: 95\nAverage: 94.5\nPassed: true`
), ...table(
    ['Variable', 'Type', 'Purpose'],
    [['`school`', 'Static', "Stores the school's name."],
    ['`studentName`', 'Instance', "Stores the student's name."],
    ['`age`', 'Instance', "Stores the student's age."],
    ['`grade`', 'Local', "Stores the student's grade."],
    ['`average`', 'Local', "Stores the student's average."],
    ['`passed`', 'Local', "Stores the student's passing status."],
    ['`student`', 'Local reference', 'Refers to a Main object.']], 'This example demonstrates how different Java variables can work together in a single program.')
}, {
    ...TD('Java Variables Cheat Sheet Summary', 'Quick syntax reference'), ...table(
    ['Operation', 'Syntax'],
    [['Declaration', '`int age;`'],
    ['Initialization', '`int age = 20;`'],
    ['Assignment', '`age = 25;`'],
    ['Constant', '`final int MAX = 100;`'],
    ['String', '`String name = "John";`'],
    ['Array', '`int[] nums = {1, 2, 3};`'],
    ['Local variable', '`int number = 10;`'],
    ['Instance variable', '`int age = 20;`'],
    ['Static variable', '`static int count = 0;`'],
    ['Parameter', '`void display(int number)`'],
    ['Addition', '`number + 5`'],
    ['Subtraction', '`number - 5`'],
    ['Multiplication', '`number * 5`'],
    ['Division', '`number / 5`'],
    ['Modulus', '`number % 5`'],
    ['Increment', '`number++`'],
    ['Decrement', '`number--`'],
    ['Widening', '`double x = 10;`'],
    ['Narrowing', '`int x = (int) 10.5;`']])
}, keyTakeways([ // Important Things to Remember
    'A variable is a named storage location used to hold data.',
    'Every Java variable has a data type.',
    'Java has eight primitive data types.',
    'Reference variables hold references to objects or arrays.',
    'Variables can be declared, initialized, and reassigned.',
    'Local variables must be initialized before use.',
    'Instance variables belong to individual objects.',
    'Static variables belong to the class and are shared.',
    'Parameters receive values passed to methods or constructors.',
    'The `final` keyword prevents a variable from being reassigned.',
    'Java variable names are case-sensitive.',
    'Variable scope determines where a variable can be accessed.',
    'Type conversion allows compatible values to be converted between data types.'
]), links([
    'Variables – Java Tutorials [Read Oracle Java Variables Tutorial](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html?utm_source=chatgpt.com)', // Explanation of variable declarations, initialization, and variable categories.',
    'Primitive Data Types [Read Primitive Data Types](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html?trk=public_post_comment-text\&utm_source=chatgpt.com)', // Explanation of the eight primitive data types and their characteristics.',
    'Declaring Member Variables [Read Declaring Member Variables](https://docs.oracle.com/javase/tutorial/java/javaOO/variables.html?utm_source=chatgpt.com)', // Explanation of instance variables, class variables, and local variables.',
    'Java Language Specification – Types, Values, and Variables [Read Java Language Specification](https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-4.html?utm_source=chatgpt.com)' // The formal technical specification of Java variable types, values, and rules.'
])]
