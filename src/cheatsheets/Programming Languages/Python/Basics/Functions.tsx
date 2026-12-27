import { type Components } from "../../../../components/Documentation";
import { codeExample, keyTakeways, links, outputExample, syntax, table, TD } from "../../../../components/Reusable";

export const PythonFunctions: Components[] = [{
    ...TD('What are Python Functions?', [
        'A **function in Python** is a reusable block of organized code designed to perform a specific task. It executes a set of instructions whenever it is called or invoked.',
        'Functions help programmers organize code, avoid repetition, simplify complex programs, and make code easier to maintain.',
        'In Python, functions can accept input values, process information, and return results.',
        '**Example of a function in everyday programming:** A calculator can have separate functions for: Addition, Subtraction, Multiplication, and Division',
        'Instead of writing the same calculation instructions repeatedly, a programmer can create a function for each operation and reuse it whenever needed.',
        <>Main purposes of Python functions<ol>
            <li><b>Code Reusability</b> – Allows the same code to be used multiple times.</li>
            <li><b>Modularity</b> – Divides a large program into smaller sections.</li>
            <li><b>Readability</b> – Makes programs easier to understand.</li>
            <li><b>Maintainability</b> – Makes it easier to modify and troubleshoot code.</li>
            <li><b>Efficiency</b> – Reduces unnecessary repetition.</li>
        </ol></>
    ])
}, {
    ...TD('Types of Python Functions', 'Python functions can be categorized into two major types:'), lists: [{
        ...TD('A. Built-in Functions', [
            'Built-in functions are predefined functions **that are already available in Python**. Programmers can use them without defining them first.',
            'Examples: `print()`, `input()`, `len()`, `sum()`, and `max()`'
        ]), examples: [{description: '`print()`', 
            ...syntax(`function_name(arguments)`), ...codeExample(`print("Hello, World!")`), 
            ...outputExample(`Hello, World!`, [
                '`print()` is a built-in Python function.', '`"Hello, World!"` is the argument.', 'The function displays the supplied text on the screen.'
            ])
        }, {description: '`len()`',
            ...codeExample(`name = "Python"print(len(name))`), 
            ...outputExample(`6`, ['`name` stores the string `"Python"`.', '`len()` calculates the number of characters.', 'The result is `6` because Python contains six characters.'])
        }, {description: '`sum()`',
            ...codeExample(`numbers = [10, 20, 30, 40]\n\nprint(sum(numbers))`), 
            ...outputExample(`100`, 'The `sum()` function calculates the total of all numerical values in the list.')
        }, {description: '`max()` and `min()`',
            ...codeExample(`numbers = [15, 5, 30, 10]\n\nprint(max(numbers))\nprint(min(numbers))`), 
            ...outputExample(`30\n5`, ['`max()` returns the highest value.', '`min()` returns the lowest value.'])
        }]
    }, {
        ...TD('B. User-defined Functions', [
            'User-defined functions are functions created by programmers using the `def` keyword. They allow programmers to create customized operations based on the requirements of a program.',
            'Examples: `greet()`, `calculate()`, `display()`, and `multiply()`'
        ]), example: {
            ...syntax(`def function_name():\n    statementsfunction_name()`), ...codeExample(`def greet():\n    print("Welcome to Python!")\n\ngreet()`), 
            ...outputExample(`Welcome to Python!`, [
                '`def` declares a new function.', '`greet` is the function name.', 'Parentheses `()` indicate the function\'s parameter list.',
                'The colon `:` indicates the beginning of the function body.', '`print()` is the instruction executed inside the function.', '`greet()` calls or invokes the function.'
            ]), explanation: 'The function does not execute its body just because it has been defined. It executes when it is called.'
        }
    },
]}, {
    ...TD('Basic Python Function Syntax and Its Components', 'A user-defined function follows a specific structure.'), example: {
        syntaxes: [
            {codeSyntax: `def function_name(parameters):\n    """Optional documentation string"""\n    statements\n    return value`, 
            explanations: [
                '**`def`** - Keyword used to define a function.',
                '**`function_name`** - Name assigned to the function.',
                '**`()`** - Parentheses containing the function\'s parameters.',
                '**`parameters`** - Variables that receive values when the function is called.',
                '**`:`** - Marks the beginning of the function body.',
                '**Docstring** - Optional description of what the function does.',
                '**`statements`** - Instructions executed by the function.',
                '**`return`** - Sends a result back to the code that called the function.'
            ]},
            {description: 'Function call syntax', codeSyntax: `function_name(arguments)`, explanation: 'The arguments are the actual values supplied when calling the function.'}
        ], 
        ...codeExample(`def add(a, b):\n    result = a + b\n    return result\n\nprint(add(10, 5))`), 
        ...outputExample(`15`, [
            '`def` – Defines the function.', '`add` – Function name.', '`a, b` – Parameters.', '`10, 5` – Arguments.',
            '`result = a + b` – Performs addition.', '`return result` – Returns the calculated answer.',
            '`print(add(10, 5))` – Calls the function and displays its returned value.'
        ])
    }
}, {
    ...TD('Python Function Parameters and Arguments', [
        '**Definition of Parameters:** Parameters are variables listed inside the parentheses of a function definition. They receive values when the function is called.',
        '**Definition of Arguments:** Arguments are the actual values or data passed to a function when it is called.'
    ]), example: {
        ...codeExample(`def greet(name):    print("Hello", name)greet("John")`, [
            '`name` is the parameter.', '`"John"` is the argument.',
            'The function receives `"John"` through the `name` parameter.', '`print()` displays the greeting.'
        ]), ...outputExample(`Hello John`)
    }, ...table(
        ['Parameters', 'Arguments'],
        [['Declared in the function definition.', 'Supplied during the function call.'],
        ['Act as placeholders.', 'Provide actual values.'],
        ['Example: name', 'Example: "John"']], null, 'Difference between Parameters and Arguments'
    )
}, {
    ...TD('Types of Python Function Arguments', 'Python supports different ways of passing arguments to functions.'), lists: [{
        ...TD('A. Positional Arguments', 'Positional arguments are arguments passed to a function based on the order or position of the parameters.'), example: {
            ...syntax(`function_name(value1, value2)`), ...codeExample(`def student(name, age):\n    print("Name:", name)\n    print("Age:", age)\n\nstudent("Maria", 18)`), 
            ...outputExample(`Name: Maria\nAge: 18`, ['`"Maria"` is assigned to `name`.', '`18` is assigned to `age`.', 'The values are assigned according to their positions.'])
        }
    }, {
        ...TD('B. Keyword Arguments', 'Keyword arguments are arguments passed by explicitly specifying the parameter names when calling a function.'), example: {
            ...syntax(`function_name(parameter1=value1, parameter2=value2)`), 
            ...codeExample(`def student(name, age):\n    print("Name:", name)\n    print("Age:", age)\n\nstudent(age=18, name="Maria")`), 
            ...outputExample(`Name: Maria\nAge: 18`, 'The arguments are assigned using parameter names. Their order does not matter because each value is associated with its corresponding parameter.')
        }
    }, {
        ...TD('C. Default Arguments', 'Default arguments are parameters that have predefined values. If the caller does not provide a value, Python uses the default value.'), example: {
            ...syntax(`def function_name(parameter=default_value):\n    statements`), ...codeExample(`def greet(name="Guest"):\n    print("Hello", name)\n\ngreet()\ngreet("Maria")`), 
            ...outputExample(`Hello Guest\nHello Maria`, [
                '`"Guest"` is the default value of `name`.',
                '`greet()` does not provide an argument, so Python uses `"Guest"`.',
                '`greet("Maria")` supplies a new argument, replacing the default for that call.'
            ])
        }
    }, {
        ...TD('D. Arbitrary Positional Arguments (`*args`)', 'Arbitrary positional arguments allow a function to accept any number of positional arguments. Python collects these arguments into a tuple.'), example: {
            ...syntax(`def function_name(*args):\n    statements`), ...codeExample(`def add_numbers(*args):\n    print(sum(args))\n\nadd_numbers(10, 20)\nadd_numbers(10, 20, 30, 40)`), 
            ...outputExample(`30\n100`, [
                '`*args` accepts multiple positional arguments.', 'Python collects the supplied values into a tuple.',
                '`sum()` calculates their total.', 'The function can accept different numbers of arguments.'
            ])
        }
    }, {
        ...TD('E. Arbitrary Keyword Arguments (`**kwargs`)', 'Arbitrary keyword arguments allow a function to accept any number of keyword arguments. Python collects them into a dictionary.'), example: {
            ...syntax(`def function_name(**kwargs):\n    statements`), ...codeExample(`def student_info(**kwargs):\n    print(kwargs)\n\nstudent_info(name="Maria", age=18, course="IT")`), 
            ...outputExample(`{'name': 'Maria', 'age': 18, 'course': 'IT'}`, [
                '`**kwargs` accepts multiple keyword arguments.', '`kwargs` stores the supplied values as a dictionary.', 'Each argument has a key and a corresponding value.'
            ])
        }, ...table(
        ['Argument type', 'Symbol / Syntax', 'Description'],
        [['Positional', 'name, 18', 'Based on parameter position.'],
        ['Keyword', 'name="Maria"', 'Based on parameter name.'],
        ['Default', 'name="Guest"', 'Uses a predefined value if omitted.'],
        ['Arbitrary positional', '*args', 'Collects extra positional arguments into a tuple.'],
        ['Arbitrary keyword', '**kwargs', 'Collects extra keyword arguments into a dictionary.']],
        null, 'Comparison of argument types:')
    }]
}, {
    ...TD('Python Return Statement', [
        'The `return` statement is used to send a value from a function back to the part of the program that called it.',
        'It allows the result of a function to be stored in a variable, displayed, or used in another calculation.'
    ]), examples: [{
        ...syntax(`def function_name():\n    statements\n    return value`),
        description: 'Returning a Single Value',
        ...codeExample(`def multiply(a, b):    return a * bresult = multiply(5, 4)print(result)`), 
        ...outputExample(`20`, [
            '`multiply()` receives two arguments.', '`a * b` multiplies the values.', '`return` sends the result back.', '`result` stores the returned value.', '`print()` displays `20`.'
        ])
    }, {
        description: 'Returning Multiple Values',
        ...codeExample(`def calculate():\n    return 10, 20, 30\n\na, b, c = calculate()\nprint(a)\nprint(b)\nprint(c)`), 
        ...outputExample(`10\n20\n30`, 'Python allows a function to return multiple values. Technically, these values are returned together as a tuple and can be unpacked into separate variables.')
    }, {
        description: 'Function Without a Return Statement',
        ...codeExample(`def greet():\n    print("Hello, Python!")\n\nresult = greet()\nprint(result)`), 
        ...outputExample(`Hello, Python!\nNone`, [
            'The function displays `"Hello, Python!"`.',
            'It does not explicitly return a value.',
            'Python automatically returns `None` when a function finishes without a return value.'
        ])
    }], lists: [{
        title: 'Important difference: `print()` vs. `return`',
        example: {
            ...codeExample(`def show_sum(a, b):\n    print(a + b)\n\ndef get_sum(a, b):    return a + b\n\nshow_sum(5, 5)\n\nanswer = get_sum(5, 5)\nprint(answer * 2)`),
            ...outputExample(`10\n20`),
            explanation: 'The first function only displays the sum. The second function returns the sum, allowing the program to multiply the result by two.'
        }, ...table(['print()', 'return'],
            [['Displays information on the screen.', 'Sends a value back to the caller.'],
            ['Does not automatically provide a reusable result.', 'Allows the result to be stored or reused.'],
            ['Primarily used for displaying output.', 'Used for producing function results.']])
    }]
}, {
    ...TD('Different Types of User-defined Functions Based on Parameters and Return Values', 'Functions can also be classified according to whether they accept parameters and return values.'), lists: [{
        ...TD('A. Function Without Parameters and Without Return Value', 'A function that does not receive any arguments and does not explicitly return a result.'), example: {
            ...codeExample(`def welcome():\n    print("Welcome to Python Programming!")\n\nwelcome()`), 
            ...outputExample(`Welcome to Python Programming!`, 'The function does not require input values. It simply executes its instructions when called.')
        }
    }, {
        ...TD('B. Function With Parameters but Without Return Value', 'A function that accepts arguments but does not explicitly return a value.'), example: {
            ...codeExample(`def display_name(name):\n    print("Student Name:", name)\n\ndisplay_name("Maria")`), 
            ...outputExample(`Student Name: Maria`, 'The function receives `"Maria"` through its parameter and displays the supplied name.')
        }
    }, {
        ...TD('C. Function Without Parameters but With Return Value', 'A function that does not accept arguments but returns a value.'), example: {
            ...codeExample(`def get_number():\n    return 100\n\nnumber = get_number()\nprint(number)`), 
            ...outputExample(`100`, 'The function does not require external input. It returns the value `100`, which is stored in the `number` variable.')
        }
    }, {
        ...TD('D. Function With Parameters and With Return Value', 'A function that receives arguments, performs an operation, and returns the result.'), example: {
            ...codeExample(`def addition(a, b):\n    return a + b\n\nresult = addition(10, 20)\nprint("Sum:", result)`), 
            ...outputExample(`Sum: 30`, 'The function receives two values, adds them, and returns the calculated result.')
        }, ...table(
            ['Function type', 'Parameters', 'Return value'],
            [['Type A', 'No', 'No explicit value'], ['Type B', 'Yes', 'No explicit value'], ['Type C', 'No', 'Yes'], ['Type D', 'Yes', 'Yes']], 
            'These four classifications are useful for understanding the basic structure and behavior of user-defined functions.', 
            'Summary'
        )
    }]
}, {
    ...TD('Lambda Functions', [
        'A lambda function is a small anonymous function that is defined using the `lambda` keyword instead of `def`.',
        'It is commonly used for short operations that can be written as a single expression.'
    ]), examples: [{
        ...syntax(`lambda arguments: expression`, [
            '**`lambda`** - Keyword used to create a lambda function.', '**`arguments`** - Input parameters of the function.',
            '**`:`** - Separates parameters from the expression.', '**`expression`** - Operation whose result is returned automatically.'
        ]), description: 'Simple Lambda Function', ...codeExample(`square = lambda x: x * x\n\nprint(square(5))`, [
            '`lambda` creates an anonymous function.', '`x` is the parameter.', '`x * x` calculates the square.',
            '`square` stores the function.', '`square(5)` calls the function with `5`.'
        ]), ...outputExample(`25`)
    }, {
        description: 'Lambda With Two Parameters', ...codeExample(`add = lambda a, b: a + b\n\nprint(add(10, 15))`), 
        ...outputExample(`25`, 'The lambda function accepts two arguments, adds them, and automatically returns the result.')
    }, {
        description: 'Lambda With Built-in `map()`', ...codeExample(`numbers = [1, 2, 3, 4, 5]\n\nsquares = list(map(lambda x: x * x, numbers))\n\nprint(squares)`, [
            '`map()` applies the supplied function to every element.',
            '`lambda x: x * x` calculates the square of each number.',
            '`list()` converts the resulting map object into a list.'
        ]), ...outputExample(`[1, 4, 9, 16, 25]`, '')
    }], ...table(
        ['Regular Function', 'Lambda Function'],
        [['Uses def.', 'Uses lambda.'],
        ['Has a function name in its definition.', 'Can be anonymous.'],
        ['Supports multiple statements.', 'Limited to one expression.'],
        ['Uses return to return a value explicitly.', 'Automatically evaluates and returns its expression.'],
        ['Suitable for larger operations.', 'Suitable for short operations.']], null, 'Difference between Regular Functions and Lambda Functions:'
    )
}, {
    ...TD('Recursive Functions', [
        'A recursive function is a function that calls itself to solve a problem. It continues calling itself until a specified stopping condition, called the *base case*, is reached.',
        'Recursive functions are commonly used for mathematical calculations, searching, and problems that can be divided into smaller versions of themselves.'
    ]), example: {
        ...syntax(`def function_name(parameters):\n    if stopping_condition:\n        return result\n    else:\n        return function_name(updated_parameters)`, [
            'Function definition – Declares the recursive function.',
            'Base case – Stops further recursive calls.',
            'Recursive case – Calls the same function again.',
            'Updated parameters – Provide the next input for the recursive call.'
        ]), description: 'Factorial Using Recursion: The factorial of a positive integer is the product of all positive integers from that number down to 1.', 
        ...codeExample(`def factorial(n):\n    if n == 1:\n        return 1\n    else:\n        return n * factorial(n - 1)\n\nprint(factorial(5))`, 
            '`5! = 5 * 4 * 3 * 2 * 1 = 120`'), 
        ...outputExample(`120`, [
            'The function receives `5`.',
            'It checks whether the number equals `1`.',
            'If not, it multiplies the number by the factorial of the previous number.',
            'This continues until the base case is reached.',
            'Python returns the calculated result.',
            <>Recursive calculation:<ul>
                <li>factorial(5)</li><li>5 * factorial(4)</li><li>5 * 4 * factorial(3)</li>
                <li>5 * 4 * 3 * factorial(2)</li><li>5 * 4 * 3 * 2 * factorial(1)</li><li>5 * 4 * 3 * 2 * 1</li>
            </ul></>, 'Result: **120**',
            '**Important:** A recursive function must have a reachable base case. Otherwise, it may continue calling itself until Python raises a `RecursionError`.'
        ])
    }
}, {
    ...TD('Function Scope and Variables', [
        'Scope refers to the area of a program where a variable can be accessed.',
        'Python uses the LEGB rule to determine where a variable is searched.',
        <>LEGB stands for:<ol><li>Local</li><li>Enclosing</li><li>Global</li><li>Built-in</li></ol></>
    ]), lists: [{
        ...TD('A. Local Variables', 'Local variables are variables declared inside a function. They are generally accessible only within that function.'), example: {
            ...codeExample(`def greet():\n    message = "Hello!"\n    print(message)\n\ngreet()`), 
            ...outputExample(`Hello!`, 'The variable `message` is declared inside `greet()`, so it is a local variable.')
        }
    }, {
        ...TD('B. Global Variables', 'Global variables are variables declared outside functions. They can be accessed by functions within their scope.'), example: {
            ...codeExample(`name = "Maria"\n\ndef greet():\n    print(name)\n\ngreet()`), 
            ...outputExample(`Maria`, 'The variable `name` is declared outside the function, allowing `greet()` to access it.')
        }
    }, {
        ...TD('C. Enclosing Variables', 'Enclosing variables are variables declared in an outer function and accessed by an inner or nested function.'), example: {
            ...codeExample(`def outer():\n    message = "Hello from outer!"\n\n    def inner():\n        print(message)\n\n    inner()\nouter()`), 
            ...outputExample(`Hello from outer!`, 'The inner function accesses the variable `message` from its enclosing function.')
        }
    }, {
        ...TD('D. Built-in Scope', 'Built-in scope contains predefined names available throughout Python programs, including built-in functions and exceptions.'), example: {
            ...codeExample(`def calculate():\n    numbers = [10, 20, 30]\n    print(sum(numbers))\n\ncalculate()`), 
            ...outputExample(`60`, '`sum()` is a built-in function that can be accessed without defining or importing it.')
        }
    }, {
        title: 'Summary of LEGB', ...table(
            ['Scope', 'Description', 'Example'],
            [['Local', 'Inside the current function.', 'message'],
            ['Enclosing', 'Inside an outer function.', 'Variable in outer()'],
            ['Global', 'At the module level.', 'name = "Maria"'],
            ['Built-in', 'Predefined Python names.', 'print(), sum()']], null, ''
        )
    }]
}, {
    ...TD('Function Docstrings', [
        'A docstring, or documentation string, is a string written at the beginning of a function body to describe the function\'s purpose, parameters, and return value.',
        'Docstrings help programmers understand how a function works.'
    ]), example: {
        ...syntax(`def function_name():\n    """Description of the function."""\n    statements`), 
        ...codeExample(`def addition(a, b):\n    """Adds two numbers and returns the result."""\n    return a + b\n\nprint(addition(10, 20))\nprint(addition.__doc__)`), 
        ...outputExample(`30\nAdds two numbers and returns the result.`, [
            'The text inside triple quotation marks is the docstring.',
            '`addition.__doc__` accesses the function\'s documentation.',
            'The function returns the sum of two numbers.'
        ])
    }
}, {
    ...TD('Function Annotations (Type Hints)', [
        'Function annotations are optional information added to function parameters and return values to indicate the expected data types.',
        'They improve code readability and help tools analyze programs. However, Python does not automatically enforce these types during normal function execution.'
    ]), example: {
        ...syntax(`def function_name(parameter: data_type) -> return_type:\n    statements`), 
        ...codeExample(`def add(a: int, b: int) -> int:\n    return a + b\n\nprint(add(10, 20))`), 
        ...outputExample(`30`, [
            '`a: int` indicates that `a` is expected to be an integer.',
            '`b: int` indicates that `b` is expected to be an integer.',
            '`-> int` indicates the expected return type.',
            '`return a + b` returns the sum.'
        ])
    }, ...table(
        ['Annotation', 'Description'],
        [['int', 'Integer'], ['float', 'Decimal number'], ['str', 'String'], ['bool', 'Boolean'], ['list', 'List'], ['tuple', 'Tuple'], ['dict', 'Dictionary']], 
        null, 'Common type annotations include:')
}, {
    ...TD('Common Python Built-in Functions Cheat Sheet', 'The following are commonly used built-in Python functions.'), ...table(
        ['Function', 'Definition / Purpose', 'Example'],
        [['print()', 'Displays information.', 'print("Hello")'],
        ['input()', 'Receives user input.', 'input("Name: ")'],
        ['len()', 'Counts the number of items.', 'len("Python")'],
        ['type()', "Identifies an object's type.", 'type(10)'],
        ['int()', 'Converts a value to an integer when possible.', 'int("10")'],
        ['float()', 'Converts a value to a floating-point number.', 'float("5.5")'],
        ['str()', 'Converts a value to a string.', 'str(100)'],
        ['bool()', 'Converts a value to Boolean.', 'bool(1)'],
        ['sum()', 'Calculates the sum of items.', 'sum([1, 2, 3])'],
        ['max()', 'Returns the largest item.', 'max([1, 5, 3])'],
        ['min()', 'Returns the smallest item.', 'min([1, 5, 3])'],
        ['abs()', 'Returns the absolute value.', 'abs(-10)'],
        ['round()', 'Rounds a number.', 'round(3.1416, 2)'],
        ['sorted()', 'Returns a sorted list.', 'sorted([3, 1, 2])'],
        ['range()', 'Produces a sequence of integers.', 'range(1, 5)'],
        ['enumerate()', 'Produces index-value pairs.', 'enumerate(["A", "B"])'],
        ['zip()', 'Combines corresponding items from iterables.', 'zip([1, 2], ["A", "B"])']]
    ), lists: [{example: {
        description: 'Using Multiple Built-in Functions', 
        ...codeExample(`numbers = [10, 20, 30, 40, 50]\n
print("Total:", sum(numbers))\nprint("Highest:", max(numbers))\nprint("Lowest:", min(numbers))\nprint("Length:", len(numbers))\nprint("Sorted:", sorted(numbers, reverse=True))`), 
        ...outputExample(`Total: 150\nHighest: 50\nLowest: 10\nLength: 5\nSorted: [50, 40, 30, 20, 10]`, 
            'The program uses five built-in functions to calculate the total, highest value, lowest value, number of elements, and descending order of the list.')
    }}]
}, {
    ...TD('Python Functions Syntax Summary', 'This section provides a quick-reference cheat sheet of the important Python function syntaxes.'), ...table(
        ['Function concept', 'Syntax'],
        [['Define a function', 'def function_name():'],
        ['Call a function', 'function_name()'], ['Function with parameters', 'def name(parameter):'], ['Function with multiple parameters', 'def name(a, b):'],
        ['Function with return', 'return value'], ['Default argument', 'def name(x=10):'], ['Positional arguments', 'name(10, 20)'],
        ['Keyword arguments', 'name(a=10, b=20)'], ['Arbitrary positional arguments', 'def name(*args):'], ['Arbitrary keyword arguments', 'def name(**kwargs):'],
        ['Lambda function', 'lambda x: x * 2'], ['Recursive function', 'def name(): name()'],
        ['Docstring', '"""Function description"""'], ['Type annotation', 'def name(x: int) -> int:']]
    )
}, {
    ...TD('Complete Python Functions Example', '**Scenario:** Create a simple student grading program using user-defined functions.'), example: {
        ...codeExample(`# Function to calculate the average
def calculate_average(math, science, english):
    return (math + science + english) / 3

# Function to determine the grade    
def determine_grade(average):
    if average >= 90:
        return "Excellent"
    elif average >= 80:
        return "Very Good"
    elif average >= 75:
        return "Passed"
    else:
        return "Failed"
        
# Function to display student information
def display_result(name, average, grade):
    print("Student Name:", name)
    print("Average:", average)
    print("Grade:", grade)
    
# Main program
student_name = "Maria"
average = calculate_average(90, 85, 95)
grade = determine_grade(average)

display_result(student_name, average, grade)`), 
        ...outputExample(`Student Name: Maria\nAverage: 90.0\nGrade: Excellent`, [<>The program demonstrates how multiple functions work together.<ol>
            <li>`calculate_average()` accepts three subject scores and calculates their average.</li>
            <li>`determine_grade()` receives the average and determines the corresponding grade using conditional statements.</li>
            <li>`display_result()` receives the student's name, average, and grade and displays them.</li>
            <li>The main program calls the functions in the correct order.</li>
        </ol></>, '**Important concept:** Each function performs a separate task. This makes the program more organized, reusable, and easier to maintain.'])
    }
}, keyTakeways([
    'A Python function is a reusable block of code designed to perform a particular task.',
    'The `def` keyword is used to define a user-defined function.',
    'A function is executed when it is called.',
    'Parameters are variables declared in a function definition.',
    'Arguments are actual values supplied when calling a function.',
    'Built-in functions are already available in Python.',
    'User-defined functions are created by programmers.',
    'The `return` statement sends a result back to the caller.',
    'The `print()` function displays information, while `return` provides a reusable result.',
    'Default arguments provide predefined values for parameters.',
    '`*args` accepts multiple positional arguments.',
    '`**kwargs` accepts multiple keyword arguments.',
    'Lambda functions are useful for short, single-expression operations.',
    'Recursive functions call themselves until a base condition is reached.',
    'Scope determines where variables can be accessed.',
    'Docstrings document the purpose of functions.',
    'Type annotations communicate expected parameter and return types.'
]), links([
    '**Python Official Documentation – Defining Functions:** [Python Tutorial: Defining Functions](https://docs.python.org/3/tutorial/controlflow.html?highlight=len\&utm_source=chatgpt.com)',
    '**Python Official Documentation – More on Defining Functions:** [Default Arguments, Keyword Arguments, \*args and \*\*kwargs](https://docs.python.org/3/tutorial/controlflow.html?highlight=lambda\&utm_source=chatgpt.com)',
    '**Python Official Language Reference – Function Definitions:** [Function Definition Syntax and Components](https://docs.python.org/3/reference/compound_stmts.html?utm_source=chatgpt.com)',
    '**Python Official Documentation – Lambda Expressions:** [Lambda Functions](https://docs.python.org/3/tutorial/controlflow.html?highlight=argument+unpacking\&utm_source=chatgpt.com)',
    '**Python.org:** [Official Python Website](https://www.python.org/?utm_source=chatgpt.com)'
])]
// Research note: Examples use Python 3 syntax. The explanations are based primarily on the official Python documentation.