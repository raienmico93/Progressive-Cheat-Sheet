import { type Components } from "../../../../components/Documentation";
import { code, codeExample, keyTakeways, links, output, outputExample, syntax, table, TD, TDE, TDSCOE } from "../../../../components/Reusable";

export const PythonVariables: Components[] = [TDE('What are Python Variables?', [
        'A **variable** in Python is a name that refers to a value or object stored and managed in a computer program. It is used to store, access, and manipulate data while a program is running.',
        'Variables allow programmers to save information and reuse it whenever necessary without repeatedly writing the same values.,',
        'Python uses **dynamic typing**, which means you do not need to declare a variable\'s data type explicitly. Python determines the type based on the assigned value.',
        <>Importance of Python Variables: Variables are important because they allow programmers to:<ol>
            <li>Store information for later use.</li><li>Perform mathematical calculations.</li><li>Manipulate text and other data.</li>
            <li>Accept and store user input.</li><li>Update information while a program runs.</li><li>Make programs easier to understand and maintain.</li>
        </ol></>
    ], {
        ...codeExample(`name = "John"\nage = 20`, ['`name` is a variable that refers to the string `"John"`.','`age` is a variable that refers to the integer `20`.'])
    }
), TDE('Basic Python Variable Syntax', 'Variable syntax refers to the correct structure or format used to create and assign values to variables in Python.', {
        ...syntax(`variable_name = value`, [
            '**`variable_name`** - The identifier or name used to refer to the variable.',
            '**`=`** - The assignment operator that assigns a value to the variable.',
            '**`value`** - The information or object assigned to the variable.'
        ]), codeExamples: [
            code(`student_name = "Maria"`, ['`student_name` is the variable name.','`=` is the assignment operator.','`"Maria"` is the assigned string value.']),
            code(`print(student_name)`, '`print()` displays the value stored in the variable.', 'To display the variable, use')
        ], ...outputExample(`Maria`),
        explanation: '**Important:** Creating or assigning a variable does not automatically display its value. You need to use `print()` to display it in a Python script.'
    }
), {
    ...TD('Ways to Declare and Assign Python Variables', 'Python supports several ways of assigning values to variables.'), lists: [
        TDSCOE('A. Single Variable Assignment', 'Assigns one value to one variable.', `variable_name = value`, 
            `name = "John"\n\nprint(name)`, `John`, 'The variable `name` stores the string `"John"`. The `print()` function displays the stored value.'
        ), TDSCOE('B. Multiple Variable Assignment', 'Assigns different values to multiple variables in one statement.', `variable1, variable2, variable3 = value1, value2, value3`, 
            `name, age, grade = "John", 18, 95\n\nprint(name)\nprint(age)\nprint(grade)`,
            `John\n18\n95`, <>Python assigns each value to its corresponding variable according to its position.<ul>
                <li>`name` receives `"John"`.</li><li>`age` receives `18`.</li><li>`grade` receives `95`.</li>
            </ul></>
        ), TDSCOE('C. Assigning the Same Value to Multiple Variables', 'Assigns one identical value to several variables in a single statement.',
            `variable1 = variable2 = variable3 = value`, `x = y = z = 10\n\nprint(x)\nprint(y)\nprint(z)`,
            `10\n10\n10`, 'All three variables are assigned the same integer value, `10`.'
        ), TDE('D. Reassigning Variables', 'Reassignment means changing the value associated with an existing variable.', [{
            ...syntax(`variable_name = initial_value\n\nvariable_name = new_value`),
            ...codeExample(`score = 85\n\nprint(score)\nscore = 95\n\nprint(score)`), 
            ...outputExample(`85\n95`, 'Initially, `score` refers to `85`. Later, it is reassigned to `95`. When printed again, Python displays the updated value.')
        }, {description: 'Python also allows a variable to refer to a value of a different data type after reassignment.',
            ...codeExample(`data = 100\nprint(data)\n\ndata = "Python"\nprint(data)`), 
            ...outputExample(`100\nPython`, 'The variable `data` initially refers to an integer and is later reassigned to a string. This is possible because Python uses dynamic typing.')
        }])
    ]
}, {
    ...TD('Python Variable Data Types', [
        'A data type identifies the category of value that a variable refers to. It determines what kind of information is represented and what operations can be performed on it.',
        'Python has several built-in data types that can be assigned to variables.',
        <>See more <u><a href="/python/data-types">Python Data Types</a></u></>
    ]), ...table(['Data type', 'Description', 'Example'],
        [['int', 'Whole numbers', 'age = 18'],
        ['float', 'Decimal numbers', 'price = 99.50'],
        ['complex', 'Numbers with real and imaginary parts', 'z = 3 + 4j'],
        ['str', 'Text or characters', "name = 'Maria'"],
        ['bool', 'True or false values', 'active = True'],
        ['list', 'Ordered, mutable collection', 'items = [1, 2, 3]'],
        ['tuple', 'Ordered, immutable collection', 'items = (1, 2, 3)'],
        ['range', 'Immutable sequence of numbers', 'nums = range(1, 5)'],
        ['dict', 'Key-value collection', "person = {'age': 18}"],
        ['set', 'Collection of unique elements', 'numbers = {1, 2, 3}'],
        ['frozenset', 'Immutable collection of unique elements', "vowels = frozenset(['a', 'e'])"],
        ['bytes', 'Immutable sequence of bytes', "data = b'Hello'"],
        ['bytearray', 'Mutable sequence of bytes', 'arr = bytearray(3)'],
        ['memoryview', 'Direct memory access to binary data', "view = memoryview(b'ABC')"],
        ['NoneType', 'Absence of a value', 'result = None']], null, 'Summary of Python Variable Data Types'
    )
}, {
    ...TD('Rules for Naming Python Variables', [
        'Variable naming rules are guidelines that determine which names are valid when creating variables in Python.',
        'Python follows specific rules for variable identifiers.'
    ]), ...table(
        ['Rule', 'Valid example', 'Invalid example'],
        [['Must start with a letter or underscore', 'name, _age', '1name'],
        ['Cannot start with a number', 'student1', '1student'],
        ['Can contain letters, numbers, and underscores', 'student_name', 'student-name'],
        ['Cannot contain spaces', 'first_name', 'first name'],
        ['Variable names are case-sensitive', 'age, Age', 'They are not interchangeable.'],
        ['Cannot use reserved keywords', 'my_class', 'class']]), lists: [{
        examples: [
            {description: 'Example of Valid Variable Names',
            ...codeExample(`name = "John"\nstudent_age = 18\nfirst_name = "Maria"\n_score = 95\nnumber1 = 100\n
print(name)\nprint(student_age)\nprint(first_name)\nprint(_score)\nprint(number1)`),
            ...outputExample(`John\n18\nMaria\n95\n100`), 
            explanation: 'All five variable names follow Python\'s naming rules.'}, 
            {description: 'Example of Invalid Variable Names',
            ...codeExample(`1name = "John"\nstudent-age = 18\nfirst name = "Maria"\nclass = "Python"`, [// These variable names are invalid because:
                '`1name` starts with a number.', '`student-age` contains a hyphen.', '`first name` contains a space.', '`class` is a reserved Python keyword.'
            ]), explanation: '**Note:** Each invalid assignment causes a syntax error. The example is illustrative; Python will stop when it encounters the first invalid statement.'},
        ]
    }]
}, TDSCOE('Checking the Data Type of a Variable', 'Python provides the built-in `type()` function to determine the data type of an object assigned to a variable.',
    `type(variable_name)`, `name = "Maria"\nage = 18\ngrade = 95.5\nis_student = True\n
print(type(name))\nprint(type(age))\nprint(type(grade))\nprint(type(is_student))`,
    `<class 'str'>\n<class 'int'>\n<class 'float'>\n<class 'bool'>`, <>The `type()` function identifies the data type associated with each variable:<ul>
        <li>`name` is a string.</li><li>`age` is an integer.</li><li>`grade` is a float.</li><li>`is_student` is a Boolean.</li>
    </ul></>
), {...TDE('Python Variables with User Input', [
        'Variables can store information entered by users through the `input()` function.',
        'The `input()` function allows a program to receive information from the keyboard.'
    ], [{
        ...syntax(`variable_name = input("Message")`),
        ...codeExample(`name = input("Enter your name: ")\n\nprint("Hello,", name)`),
        outputExamples: [
            output(`Enter your name: Maria`, '', 'Sample input'), 
            output(`Hello, Maria`, [
                '`input()` displays a message asking the user to enter information.',
                'The entered information is stored in the `name` variable.',
                '`print()` displays a greeting using the stored value.'
            ], 'After Input')
        ], explanation: '**Important:** The `input()` function returns a string by default, even when the user enters a number.'
    }, {
        description: 'Example Using Integer Input',
        ...codeExample(`age = int(input("Enter your age: "))\n\nprint("Your age is:", age)`),
        outputExamples: [
            output(`Enter your age: 18`, ['`input()` receives the user\'s entry as text.','`int()` converts the entered text into an integer.','The converted value is stored in `age`.'], 'Sample input'),
            output(`Your age is: 18`)
        ]
    }]), ...table(['Function', 'Purpose', 'Example'],
        [['int()', 'Converts to integer', 'int("20")'], ['float()', 'Converts to float', 'float("20.5")'], ['str()', 'Converts to string', 'str(20)'], ['bool()', 'Converts to Boolean', 'bool(1)']],
    null, 'Other useful conversion functions include')
}, TDE('Python Constants', [
    'A constant is a variable-like name intended to represent a value that should not change throughout a program.', 
    'Unlike some programming languages, Python does not enforce ordinary constants through a special assignment syntax.', 
    'By convention, programmers use uppercase letters to identify constants.'], {
    ...syntax('CONSTANT_NAME = value'),
    ...codeExample(`PI = 3.14159\nMAX_STUDENTS = 40\nSCHOOL_NAME = "ABC Academy"\n\nprint(PI)\nprint(MAX_STUDENTS)\nprint(SCHOOL_NAME)`, [
        '`PI` represents a mathematical constant.','`MAX_STUDENTS` represents a maximum student capacity.','`SCHOOL_NAME` represents a school name.'
    ]), ...outputExample(`3.14159\n40\nABC Academy`), 
    explanation: 'The uppercase naming convention communicates that these values are intended to remain unchanged. However, Python does not automatically prevent reassignment.'
}), {
    ...TD('Python Variable Scope', [
        'Variable scope refers to the region of a program where a variable can be accessed.',
        'Python has different variable scopes.'
    ]), lists: [TDSCOE('A. Local Variables', 'A local variable is created inside a function and is generally accessible only within that function.', 
        '', `def greet():\n    message = "Hello, Python!"\n    print(message)\n\ngreet()`,
        `Hello, Python!`, 'The variable `message` is created inside the `greet()` function. It is a local variable because it belongs to that function\'s scope.'
    ), TDSCOE('B. Global Variables', 'A global variable is defined outside functions and can generally be accessed throughout the module.', 
        '', `name = "Maria"\n\ndef greet():\n    print("Hello,", name)\n\ngreet()\nprint(name)`,
        `Hello, Maria\nMaria`, 'The variable `name` is defined outside the function. Both the function and the main program can access it.'
    ), TDSCOE('C. Modifying a Global Variable', 'The `global` keyword allows a function to reassign a variable defined in the module\'s global scope.', 
        '', `score = 50\n\ndef update_score():\n    global score\n    score = 100\n\nupdate_score()\n\nprint(score)`,
        `100`, 'The `global` keyword tells Python that `score` refers to the module-level variable rather than a new local variable.'
    )]
}, TDE('Deleting Python Variables', 'Python provides the `del` statement to remove a variable name from its current namespace.', {
    ...syntax(`del variable_name`),
    ...codeExample(`name = "John"\n\nprint(name)\n\ndel name`),
    ...output(`John`, [
        'The first `print()` displays the value of `name`.',
        '`del name` removes the variable name.',
        'Attempting to access `name` afterward raises a `NameError`.'
    ]), explanation: 'Deleting a variable name does not necessarily mean that the referenced object is immediately destroyed; Python manages object lifetimes automatically.'
}), TDSCOE('Complete Python Variables Example', 'The following program demonstrates how variables can be used together in a simple student information system.',
    '', `# Student Information System\n
student_name = "Maria"
student_age = 18
student_grade = 95.5
is_enrolled = True

# Display student information\n
print("STUDENT INFORMATION")
print("-------------------")

print("Name:", student_name)
print("Age:", student_age)
print("Grade:", student_grade)
print("Enrolled:", is_enrolled)

# Calculate next grade\n
new_grade = student_grade + 2
print("Updated Grade:", new_grade)

# Check grade condition\n
print("Passed:", new_grade >= 75)`,
    `STUDENT INFORMATION\n-------------------\nName: Maria\nAge: 18\nGrade: 95.5\nEnrolled: True\nUpdated Grade: 97.5\nPassed: True`, [
        '**`student_name = "Maria"`** - Stores the student\'s name.',
        '**`student_age = 18`** - Stores the student\'s age.',
        '**`student_grade = 95.5`** - Stores the student\'s grade.',
        '**`is_enrolled = True`** - Stores the student\'s enrollment status.',
        '**`new_grade = student_grade + 2`** - Calculates the updated grade.',
        '**`new_grade >= 75`** - Checks whether the updated grade meets the passing threshold.',
        '**`print()`** - Displays the information and calculation results.',
        'This example demonstrates how different variable types can work together in one Python program.'
    ]
), {
    ...TD('Python Variables Cheat Sheet', 'This table summarizes the important syntax and functions discussed in this research.'), 
    ...table(['Concept', 'Syntax', 'Purpose'],
        [['Variable assignment', 'x = 10', 'Assigns a value'],
        ['Multiple assignment', 'x, y = 10, 20', 'Assigns multiple values'],
        ['Same-value assignment', 'x = y = 10', 'Assigns the same value'],
        ['Reassignment', 'x = 20', 'Changes the assigned value'],
        ['Data type', 'type(x)', 'Checks the data type'],
        ['User input', 'x = input()', 'Accepts user input'],
        ['Integer conversion', 'int(x)', 'Converts to integer'],
        ['Float conversion', 'float(x)', 'Converts to float'],
        ['String conversion', 'str(x)', 'Converts to string'],
        ['Boolean conversion', 'bool(x)', 'Converts to Boolean'],
        ['Display variable', 'print(x)', 'Displays the value'],
        ['Delete variable', 'del x', 'Removes a variable name'],
        ['Global declaration', 'global x', 'Refers to a global variable'],
        ['Constant convention', 'MAX_SIZE = 100', 'Represents an intended constant']])
}, keyTakeways([
    'A Python variable is a name that refers to a value or object.',
    'Variables are created through assignment using the `=` operator.',
    'Python uses dynamic typing, so explicit type declarations are not required.',
    'Python supports different data types, including integers, floats, strings, Booleans, lists, tuples, dictionaries, and sets.',
    'Variable names must follow Python\'s naming rules.',
    'Variables can be reassigned to different values and data types.',
    'The `type()` function identifies a variable\'s data type.',
    'The `input()` function accepts information from users.',
    'Constants are conventionally written using uppercase names.',
    'Variable scope determines where a variable can be accessed.',
    'The `del` statement removes a variable name.',
    'Variables make programs more flexible, reusable, and easier to maintain.'
]), links([
    '[Python Official Documentation – Assignment Statements](https://docs.python.org/3/reference/simple_stmts.html?highlight=__all__\&utm_source=chatgpt.com) – Explains assignment syntax and how Python associates names with values.',
    '[Python Official Documentation – Data Model](https://docs.python.org/3.11/reference/datamodel.html?utm_source=chatgpt.com) – Discusses objects, values, identities, and data types.',
    '[Python Official Documentation – Execution Model](https://docs.python.org/3/reference/executionmodel.html?highlight=__builtins__\&utm_source=chatgpt.com) – Explains name binding and variable scope.',
    '[DigitalOcean – How To Use Variables in Python 3](https://www.digitalocean.com/community/tutorials/how-to-use-variables-in-python-3?comment=64112\&utm_source=chatgpt.com) – Provides practical examples of variable assignment, naming rules, and data types.',
    '[Germanna Community College – Python: Variables and Data Types](https://germanna.edu/sites/default/files/2022-03/Python%20-%20Variables%20and%20Data%20Types.pdf?utm_source=chatgpt.com#page=1) – Provides an introductory academic reference about variables and data types.'
])]
