import { type Components } from "../../../../components/Documentation";
import { code, codeExample, keyTakeways, links, outputExample, syntax, table, TD, TDSCOE } from "../../../../components/Reusable";

export const PythonModules: Components[] = [{
    ...TD('What is Python Module?', [
        'A **Python Module** is a Python file containing code, such as variables, functions, classes, and executable statements, that can be reused in another Python program through importing.',
        'A module helps programmers organize code into separate files, making programs easier to understand, maintain, reuse, and manage.',
        'In Python, a module usually has a `.py` file extension.',
        'According to the official Python documentation, modules allow programmers to place definitions in separate files and reuse them in other programs.'
    ]), example: {
        codeExamples: [
            code(`# calculator.pydef add(a, b):\n    return a + b\n\ndef subtract(a, b):\n    return a - b`, ['`calculator.py` is the module.','`add()` and `subtract()` are functions inside the module.'], 
                'A Python file named `calculator.py` can contain mathematical functions that can be imported and used by another Python file.'),
            code(`import calculator\n\nprint(calculator.add(10, 5))`, ['`import calculator` imports the module.', '`calculator.add(10, 5)` calls the `add()` function.', '`print()` displays the returned result.'], 
                '`main.py` - Another Python file can import the module and use its functions.'),
        ], ...outputExample(`15`)
    }
}, {
    ...TD('Purpose and Importance of Python Modules', <>Python modules are important because they provide the following advantages:<ol>
    <li><b>Code Reusability</b> – Functions and classes can be reused in multiple programs without rewriting them.</li>
    <li><b>Code Organization</b> – Large programs can be divided into smaller files.</li>
    <li><b>Maintainability</b> – Individual modules can be updated without modifying the entire program.</li>
    <li><b>Readability</b> – Separating code into modules makes programs easier to understand.</li>
    <li><b>Namespace Management</b> – Modules organize variables, functions, and classes under their own names.</li>
    <li><b>Collaboration</b> – Different programmers can work on separate modules of the same project.</li>
</ol></>)}, {
    ...TD('Types of Python Modules', 'Python modules can be classified into three common categories.'), lists: [{
        ...TD('A. Built-in Modules', [
            '**`sys`** - Provides access to interpreter-related information and functions.', '**`math`** - Provides mathematical functions and constants.',
            '**`time`** - Provides time-related functions.', '**`itertools`** - Provides tools for working with iterators.'
        ]), definition: 'Built-in modules are modules implemented as part of the Python interpreter. They are available without installing separate packages. Examples include:', example: {
            ...codeExample(`import math\n\nprint(math.sqrt(25))`, ['`import math` imports the math module.', '`math.sqrt(25)` calculates the square root of 25.', '`print()` displays the result.']),
            ...outputExample(`5.0`, 'The output is `5.0` because `sqrt()` returns a floating-point number.')
        }
    }, {
        ...TD('B. User-Defined Modules', 'User-defined modules are Python files created by programmers to store their own variables, functions, and classes for reuse.'), example: {
            codeExamples: [
                code(`def say_hello():\n    print("Hello, welcome to Python!")`, '`greetings.py` is a user-defined module.', 'Create a file named `greetings.py`.'),
                code(`import greetings\n\ngreetings.say_hello()`, 
                    ['`say_hello()` is a function inside the module.', '`import greetings` makes the module accessible.', '`greetings.say_hello()` executes the function.'], 
                'Create another file named `main.py`.'),
            ], ...outputExample(`Hello, welcome to Python!`,),
        }
    }, {
        ...TD('C. Third-Party Modules', ['**`requests`** - Makes HTTP requests.','**`numpy`** - Supports numerical computing.','**`pandas`** - Supports data manipulation and analysis.','**`matplotlib`** - Creates data visualizations.']), 
        definition: 'Third-party modules are modules developed by individuals or organizations outside the Python core distribution. They are commonly distributed through the Python Package Index (PyPI). Examples include:', example: {
            ...syntax(`pip install numpy`, 'First, install NumPy if it is not already installed'),
            ...codeExample(`import numpy as np\n\nnumbers = np.array([10, 20, 30])\n\nprint(numbers)`, [
                '`import numpy as np` imports NumPy using the shorter name `np`.',
                '`np.array()` creates a NumPy array.', '`numbers` stores the array.', '`print()` displays the array.'
            ]), ...outputExample(`[10 20 30]`, 'Third-party modules generally need to be installed before they can be imported.'),
        }
    }]
}, {
    ...TD('Python Module Syntaxes and Components', 'There are several ways to import and use Python modules.'), lists: [{
        ...TD('A. `import` Statement', 'The `import` statement loads a module so its functions, variables, and classes can be accessed.'), example: {
            ...syntax('import module_name', ['**`import`** - Python keyword used to import a module.', '**`module_name`** - Name of the module being imported.']), 
            ...codeExample(`import math\n\nprint(math.pi)`, 'The `math` module is imported, and `math.pi` accesses its mathematical constant representing pi.'),
            ...outputExample(`3.141592653589793`),
        }
    }, {
        ...TD('B. `from ... import` Statement', 'Imports a specific function, variable, or class from a module instead of importing the module name for access.'), example: {
            ...syntax('from module_name import function_name', [
                '**`from`** - Specifies the source module.', '**`module_name`** - Name of the module.',
                '**`import`** - Specifies the item to import.', '**`function_name`** - Function or other item being imported.'
            ]), ...codeExample(`from math import sqrt\n\nprint(sqrt(36))`, ['`from math` identifies the source module.','`import sqrt` imports only the square-root function.','`sqrt(36)` calculates the square root of 36.']),
            ...outputExample(`6.0`),
        }
    }, {
        ...TD('C. Importing Multiple Items', 'Allows programmers to import multiple functions, variables, or classes from the same module in one statement.'), example: {
            ...syntax('from module_name import item1, item2, item3'), 
            ...codeExample(`from math import sqrt, pow, factorial\n\nprint(sqrt(64))\nprint(pow(2, 3))\nprint(factorial(5))`, [
                '`sqrt(64)` calculates the square root of 64.', '`pow(2, 3)` raises 2 to the power of 3.', 
                '`factorial(5)` calculates the factorial of 5.','All three functions are imported from the `math` module.']),
            ...outputExample(`8.0\n8.0\n120`),
        }
    }, {
        ...TD('D. Importing a Module with an Alias (`as`)', 'Allows programmers to assign a shorter or alternative name to an imported module or item.'), example: {
            ...syntax('import module_name as alias_name', [
                '**`import`** - Imports the module.','**`module_name`** - Original module name.',
                '**`as`** - Assigns an alternative name.','**`alias_name`** - Shortened or alternative name.'
            ]), ...codeExample(`import math as m\n\nprint(m.sqrt(49))`, ['`math` is the original module name.','`as m` assigns the alias `m`.', '`m.sqrt(49)` accesses the square-root function using the alias.']),
            ...outputExample(`7.0`)
        }
    }, {
        ...TD('E. Importing All Items Using `*`', 'Imports names exposed by a module into the current namespace.'), example: {
            ...syntax('from module_name import *'), 
            ...codeExample(`from math import *\n\nprint(sqrt(81))\nprint(factorial(4))`, 'The asterisk (`*`) imports the names made available by the module. The functions can then be called without writing the module name.'),
            ...outputExample(`9.0\n24`, '**Important:** This approach is generally discouraged in larger programs because it can cause naming conflicts and make code harder to understand. Explicit imports are preferred.'),
        }
    }, {
        ...TD('F. Importing a Module with an Alias for a Specific Function', 'Imports a particular item from a module and gives that item a different name.'), example: {
            ...syntax('from module_name import function_name as alias_name'), 
            ...codeExample(`from math import factorial as fact\n\nprint(fact(5))`, ['`math` is the source module.','`factorial` is the original function.',
            '`as fact` assigns the alias `fact`.','`fact(5)` calculates the factorial of 5.']),
            ...outputExample(`120`),
        }
    }, {
        ...TD('G. Importing Multiple Modules', 'Allows programmers to import multiple modules in one statement.'), example: {
            ...syntax('import module1, module2, module3'), 
            ...codeExample(`import math, random\n\nprint(math.sqrt(100))\nprint(random.randint(1, 10))`, [
                '`math` provides mathematical functions.', '`random` provides random-number generation.',
                '`math.sqrt(100)` calculates the square root of 100.', '`random.randint(1, 10)` returns a randomly selected integer from 1 to 10, inclusive.']),
            ...outputExample(`10.0\n7`, 'The second output can change each time the program runs.'),
        }
    }]
}, {
    ...TD('Creating Your Own Python Module', ['A programmer can create a module by saving Python code inside a `.py` file.', '**Example scenario:** Create a module that performs basic arithmetic operations.']),
    lists: [{
        ...TD('Step 1: Create a Python module', 'Create a file named `operations.py`.'), example: {
            ...codeExample(`# operations.pydef add(a, b):\n    return a + b\n\n
def subtract(a, b):\n    return a - b\n\ndef multiply(a, b):\n    return a * b\n\ndef divide(a, b):\n    return a / b`, [
                '**`operations.py`** - Filename of the module.', '**`def`** - Keyword used to define a function.',
                '**`add()`** - Function that performs addition.', '**`subtract()`** - Function that performs subtraction.',
                '**`multiply()`** - Function that performs multiplication.', '**`divide()`** - Function that performs division.',
                '**`a, b`** - Parameters that receive values.', '**`return`** - Sends the calculated result back to the caller.'
            ]),
        }
    }, {
        ...TD('Step 2: Create the main Python program', 'Create another file named `main.py` in the same folder.'), example: {
            ...codeExample(`# main.py\n\nimport operations\n\nprint("Addition:", operations.add(10, 5))\nprint("Subtraction:", operations.subtract(10, 5))
print("Multiplication:", operations.multiply(10, 5))\nprint("Division:", operations.divide(10, 5))`),
        }
    }, {
        ...TD('Step 3: Run the main program', ''), examples: [{
            ...codeExample(`python main.py`, '', 'Execute'),
            ...outputExample(`Addition: 15\nSubtraction: 5\nMultiplication: 50\nDivision: 2.0`, [
                '`import operations` imports the user-defined module.','`operations.add(10, 5)` performs addition.','`operations.subtract(10, 5)` performs subtraction.',
                '`operations.multiply(10, 5)` performs multiplication.','`operations.divide(10, 5)` performs division.','Each result is displayed using `print()`.'
            ])
        }, outputExample(`PythonProject/\n│\n├── operations.py\n│\n└── main.py`, 'Both files are in the same folder, allowing Python to find the `operations` module when running `main.py`.', 'Folder structure')]
    }]
}, {
    ...TD('Important Python Module Functions and Attributes', 'Python provides built-in functions and special module attributes that help programmers examine and manage modules.'), 
    lists: [TDSCOE('A. `dir()` – Display Module Contents', 'Returns a list of names defined by a module, including its functions, variables, and other attributes.',
        `dir(module_name)`, `import math\n\nprint(dir(math))`,
        `['__doc__', '__loader__', '__name__',\n '__package__', '__spec__', 'acos',\n 'asin', 'atan', 'ceil', 'cos',
 'degrees', 'e', 'exp', 'floor',\n 'factorial', 'pi', 'pow', 'radians',\n 'sin', 'sqrt', 'tan', ...]`, 
 ['The result is a list of available names.','The exact list can vary depending on the Python implementation and version.', 
    '`dir()` examines the module.','`math` specifies the module being examined.']
    ), TDSCOE('B. `help()` – Display Module Documentation', 'Displays documentation and information about a module, function, class, or other Python object.',
        `help(module_name)`, `import mathhelp(math)`, `Help on module math:\n\nNAME\n    math\n
DESCRIPTION\n    This module provides access to mathematical\n    functions defined by the C standard.\n
FUNCTIONS\n    sqrt(x)\n    factorial(x)\n    ceil(x)\n    floor(x)`, 
['`help()` displays documentation.', '`math` identifies the module.', 'The output provides information about the module and its available functions.', 'The actual documentation output is longer than the simplified example.']
    ), TDSCOE('C. `__name__` – Identify the Module Name', 'A special module attribute containing the module\'s name. When a module is executed as the main program, its `__name__` value is set to `"__main__"`.',
        `module_name.__name__`, `import math\n\nprint(math.__name__)`, `math`, 'The `__name__` attribute identifies the imported module. In this example, the imported module is named `math`.'
    ), {
        ...TD('D. `__file__` – Identify the Module File Location', 'An attribute available on many file-based modules that indicates the path of the file from which the module was loaded.'), example: {
            ...syntax(`module_name.__file__`),
            ...codeExample(`import math\n\nprint(math.__file__)`, 'The `__file__` attribute can help identify where an imported file-based module is located. It is not available for every module.'),
            ...outputExample(`/home/user/PythonProject/operations.py`, 'The output depends on the Python installation and environment. Some built-in modules do not have a `__file__` attribute.','For a user-defined module, the output might look like'),
        }
    }, TDSCOE('E. `reload()` – Reload an Imported Module', 'Reloads a previously imported module, allowing updated module code to be loaded into the current Python session.',
        `import importlib\n\nimportlib.reload(module_name)`, `import operations\nimport importlib\n\nimportlib.reload(operations)`,
        `<module 'operations' from '.../operations.py'>`, [
            '`import importlib` imports Python\'s module management library.','`importlib.reload()` reloads the specified module.',
            '`operations` identifies the module to reload.','This is particularly useful when editing a module during an interactive Python session.'
        ]
    )]
}, {
    ...TD('The `if __name__ == "__main__"` Statement', [
        'This conditional statement determines whether a Python file is being executed directly or imported as a module.',
        'It allows programmers to write code that runs only when the file is executed directly.'
    ]), examples: [{
        ...syntax(`if __name__ == "__main__":\n    # Statements to execute`, [
            '**`if`** - Starts a conditional statement.','**`__name__`** - Special variable identifying the module\'s execution context.',
            '**`==`** - Equality comparison operator.','**`"__main__"`** - Special string value assigned when the file runs as the main program.',
            '**`:`** - Marks the beginning of the conditional block.','**Indented statements** - Code executed when the condition is true.'
        ]), ...codeExample(`def say_hello():\n    print("Hello, Python!")\n\nif __name__ == "__main__":\n    say_hello()`),
    }, {
        ...codeExample(`python greetings.py`, 'When `greetings.py` is run directly, its `__name__` value is `"__main__"`, so `say_hello()` executes.', 'Case 1: Run the file directly'),
        ...outputExample(`Hello, Python!`)
    }, {
        ...codeExample(`import greetings\n\nprint("Main program executed.")`, 'When `greetings.py` is imported into `main.py`, its `__name__` value is `"greetings"`. Therefore, the conditional block does not execute.', 'Case 2: Import the file from another program'),
        ...outputExample(`Main program executed.`), explanation: 'This technique prevents code intended for direct execution from running automatically when the module is imported.'
    }]
}, {
    ...TD('Python Module vs. Python Package', <>A module and a package are related, but they are not exactly the same.<ul>
        <li>Python Module: A module is a file containing Python code, usually with a `.py` extension.</li>
        <li>Python Package: A package is a way of organizing related modules into a hierarchical structure. A regular package commonly contains an `__init__.py` file.</li>
    </ul></>), examples: [{codeExamples: [
        code('calculator.py', 'A single Python file.', 'Module'),
        code('utilities/\n  __init__.py\n  calculator.py\n  greetings.py', 'A collection of organized modules.', 'Package')
    ]}, {description: 'Example of importing from a package', codeExamples: [
        code(`project/
├── main.py
└── utilities/
    ├── __init__.py
    ├── calculator.py
    └── greetings.py`, ['`utilities` is the package.', '`calculator` is the module inside the package.'], 'Suppose the project has this structure'),
        code(`def add(a, b):\n    return a + b`, '`add` is the function being imported.', 'File: `utilities/calculator.py`'),
        code(`from utilities.calculator import add\n\nprint(add(15, 5))`, '', 'File: `main.py`'),
    ], ...outputExample(`20`, ['`add(15, 5)` performs the calculation and returns `20`.','**Important distinction:** All packages are modules in Python\'s import system, but not all modules are packages.'])}]
}, {
    ...TD('Commonly Used Python Modules Cheat Sheet', 'The following are examples of modules available in Python\'s standard library.'), ...table(
        ['Module', 'Purpose', 'Example syntax'],
        [['math', 'Mathematical operations', 'math.sqrt(25)'],['random', 'Random number generation', 'random.randint(1, 10)'],['datetime', 'Date and time operations', 'datetime.date.today()'],
        ['time', 'Time-related operations', 'time.sleep(2)'],['os', 'Operating system interaction', 'os.getcwd()'],['sys', 'Python interpreter information', 'sys.version'],
        ['statistics', 'Statistical calculations', 'statistics.mean([2,4,6])'],['calendar', 'Calendar operations', 'calendar.month(2026, 12)'],
        ['json', 'JSON data processing', 'json.dumps(data)'],['re', 'Regular expression operations', 're.findall(pattern, text)']]
    ), lists: [{examples: [{
        description: 'Random Module: The `random` module generates pseudo-random numbers and provides related randomization functions.',
        ...codeExample(`import random\n\nnumber = random.randint(1, 100)\nprint(number)`, '`randint(1, 100)` generates a random integer between 1 and 100, inclusive. The output can differ every time the program runs.'),
        ...outputExample(`57`)
    }, {
        description: 'Datetime Module: The `datetime` module provides classes for working with dates and times.',
        ...codeExample(`import datetime\n\ntoday = datetime.date.today()\nprint(today)`, [
            '`import datetime` imports the module.','`datetime.date.today()` retrieves the current local date.',
            '`today` stores the returned date.','`print()` displays the date.'
        ]), ...outputExample(`2026-12-15`,'The output depends on the actual date when the program runs.')
    }, {
        description: 'Statistics Module: The `statistics` module provides functions for calculating mathematical statistics.',
        ...codeExample(`import statisticsnumbers = [10, 20, 30, 40, 50]print(statistics.mean(numbers))print(statistics.median(numbers))`, [
            '`mean()` calculates the average.',
            '`median()` calculates the middle value of an ordered dataset.'
        ]), ...outputExample(`30\n30`, 'Both results are 30.')
    }, {
        description: 'OS Module: The `os` module provides functions for interacting with the operating system.',
        ...codeExample(`import os\n\nprint(os.getcwd())`, '`os.getcwd()` retrieves the current working directory of the Python program. The output depends on where the program is running.'),
        ...outputExample(`/home/user/PythonProject`)
    }]}]
}, {
    ...TD('Python Module Syntax Summary', 'This is a quick-reference table of the most important module-related syntaxes.'), ...table(
        ['Syntax', 'Description'],
        [['import math', 'Import an entire module.'], ['from math import sqrt', 'Import a specific function.'], ['from math import sqrt, pow', 'Import multiple functions.'],
        ['import math as m', 'Import a module with an alias.'], ['from math import sqrt as root', 'Import a function with an alias.'], ['from math import *', 'Import available names from a module.'],
        ['dir(math)', 'Display module attributes.'], ['help(math)', 'Display module documentation.'], ['math.__name__', 'Access the module name.'],
        ['math.__file__', 'Access the module file location, if available.'], ['importlib.reload(math)', 'Reload an imported module.'], ['if __name__ == "__main__":', 'Check whether the file is running directly.']]
    )
}, {
    title: 'Important Differences to Remember', ...table(
        ['Concept', 'Meaning'],
        [['Module', 'A file or importable unit containing Python code.'], ['Package', 'A module that organizes other modules hierarchically.'], ['Library', 'A collection of reusable code, which may contain modules and packages.'],
        ['Function', 'A reusable block of code that performs a particular task.'], ['Class', 'A blueprint for creating objects.'], ['import', 'A statement that makes a module or its contents accessible.'],
        ['Alias', 'An alternative name assigned to a module or imported item.']],
        '**Technical note:** In strict Python terminology, built-in modules are provided directly by the interpreter, while modules such as `math`, `time`, and `itertools` are generally categorized as standard-library modules. These categories can overlap in some implementations.'
    )
}, keyTakeways([
    'A Python module is a file containing reusable Python code.',
    'Modules help organize programs into smaller and manageable components.',
    'Python modules can be built-in, standard-library, user-defined, or third-party modules.',
    'The `import` statement makes modules accessible.',
    'The `from ... import` statement imports specific items.',
    'The `as` keyword assigns an alias to a module or imported item.',
    'The `dir()` function displays names defined by a module.',
    'The `help()` function displays module documentation.',
    'The `__name__` attribute identifies the module\'s execution name.',
    'The `if __name__ == "__main__"` statement separates direct execution from imported execution.',
    'Packages organize related modules into a hierarchical structure.',
    'Third-party modules may need to be installed before they can be used.',
]), links([
    '[Python 3.14 – Modules (Official Tutorial)](https://docs.python.org/3.14/tutorial/modules.html?utm_source=chatgpt.com) – Explains module definitions, importing, aliases, and module execution.',
    '[Python 3.14 – Standard Library](https://docs.python.org/3.14/library/?utm_source=chatgpt.com) – Provides information about Python\'s standard-library modules.',
    '[Python 3.14 – The Import System](https://docs.python.org/3.14/reference/import.html?utm_source=chatgpt.com) – Explains modules, packages, and the import mechanism.',
    '[Python Language Reference](https://docs.python.org/3.14/reference/?utm_source=chatgpt.com) – Explains Python syntax and language behavior.',
    '[Python Official Documentation](https://docs.python.org/3.14/?utm_source=chatgpt.com) – Main documentation portal.'
])]
