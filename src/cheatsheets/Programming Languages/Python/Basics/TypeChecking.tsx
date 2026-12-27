import { type Components } from "../../../../components/Documentation";
import { code, codeExample, keyTakeways, links, output, outputExample, syntax, table, TD, TDE, TDSCOE } from "../../../../components/Reusable";

export const PythonTypeChecking: Components[] = [TD('What is Python Type Checking?', [
    '**Python Type Checking** is the process of examining the data types of variables, values, function arguments, and return values to determine whether they match the expected types in a Python program.',
    'Type checking helps programmers identify type-related errors, improve code reliability, and make programs easier to understand and maintain.',
    <>Python supports two main approaches to type checking:<ol>
        <li><b>Dynamic Type Checking (Runtime Type Checking)</b> – Checks the actual type of an object while the program is running.</li>
        <li><b>Static Type Checking</b> – Examines the code before execution using tools such as type checkers and IDEs.</li>
    </ol></>,
    'Python also provides built-in functions such as `type()` and `isinstance()` for checking data types.'
]), {
    title: 'Types of Python Type Checking', lists: [TDSCOE(
        'A. Dynamic Type Checking', 'Dynamic type checking occurs while a Python program is running. Python determines the type of a value at runtime.',
        `type(value)`, `name = "John"\nage = 20\n\nprint(type(name))\nprint(type(age))`,
        `<class 'str'>\n<class 'int'>`, [
            '`name` contains a string value.', '`age` contains an integer value.', '`type()` identifies the actual data type of each variable.', 'Python determines these types while executing the program.'
        ]
    ), TDSCOE(
        'B. Static Type Checking', [
            'Static type checking examines the expected data types in source code without requiring the program to execute normally.',
            'Python supports type annotations, which can be analyzed by external tools such as static type checkers.'
        ], `variable: data_type = value`, `name: str = "John"\nage: int = 20\n\nprint(name)\nprint(age)`,
        `John\n20`, [
            '`name: str` indicates that `name` is expected to contain a string.', '`age: int` indicates that `age` is expected to contain an integer.',
            'The colon (`:`) introduces a type annotation.', 'The assignment operator (`=`) assigns the value.',
            '**Important:** Python does not automatically enforce ordinary type annotations at runtime. A static type checker can identify mismatches before execution.'
        ]
    )]
}, {
    title: 'Common Python Type Checking Functions and Syntaxes', lists: [
        TDE('A. `type()` – Check the Exact Data Type', 'The `type()` function returns the type or class of an object.', {
            ...syntax(`type(object)`, [
                '**`type`** - Built-in Python function.',
                '**`object`** - Variable or value whose type will be checked.',
                '**`()`** - Contains the object being examined.'
            ]), ...codeExample(`result = type(100)\n\nprint(result)`),
            ...outputExample(`<class 'int'>`, [
                '`number` stores the integer `100`.',
                '`type(number)` checks its data type.',
                'The result indicates that the variable belongs to the `int` class.'
            ])
        }), TDE('B. `isinstance()` – Check Whether an Object Belongs to a Type', 'The `isinstance()` function checks whether an object is an instance of a specified class or one of its subclasses.', {
            ...syntax(`isinstance(object, classinfo)`, [
                '**`isinstance`** - Built-in Python function.',
                '**`object`** - Value or variable being checked.',
                '**`classinfo`** - Expected data type or tuple of types.',
                '**`()`** - Holds the function arguments.'
            ]), ...codeExample(`age = 20\n\nprint(isinstance(age, int))\nprint(isinstance(age, str))`),
            ...outputExample(`True\nFalse`, [
                '`isinstance(age, int)` checks whether `age` is an integer.',
                'The result is `True` because `age` contains an integer.',
                '`isinstance(age, str)` checks whether `age` is a string.',
                'The result is `False` because `age` is not a string.'
            ])
        }), TDE('C. `isinstance()` with Multiple Data Types', 'The `isinstance()` function can check whether an object belongs to any of several specified data types.', {
            ...syntax(`isinstance(object, (type1, type2))`), ...codeExample(`print(isinstance(25, (int, float)))`),
            ...outputExample(`True`, [
                '`value` contains the integer `25`.',
                '`(int, float)` specifies two acceptable data types.',
                '`isinstance()` returns `True` because the value is an integer.',
                'This is useful when a variable is allowed to contain more than one data type.'
            ])
        }), TDE('D. `issubclass()` – Check Class Inheritance', 'The `issubclass()` function checks whether one class is a subclass of another class.', {
            ...syntax(`issubclass(class, classinfo)`, [
                '`class`: The class being examined.',
                '`classinfo`: The parent class or tuple of possible parent classes.'
            ]), ...codeExample(`class Animal:\n    pass\n\nclass Dog(Animal):\n    pass\n\nprint(issubclass(Dog, Animal))`),
            ...outputExample(`True`, [
                '`Animal` is the parent class.', '`Dog` inherits from `Animal`.',
                '`issubclass(Dog, Animal)` checks their inheritance relationship.',
                'The result is `True` because `Dog` is a subclass of `Animal`.'
            ])
        }), TDE('E. `type()` with Comparison Operators', 'The `type()` function can be combined with the identity operator `is` to determine whether an object has an exact specified type.', {
            ...syntax(`type(object) is data_type`), 
            ...codeExample(`value = 50\n\nif type(value) is int:\n    print("The value is an integer.")\nelse:\n    print("The value is not an integer.")`),
            ...outputExample(`The value is an integer.`, [
                '`type(value)` retrieves the exact type of `value`.',
                '`is int` compares that type with the integer class.',
                'The `if` statement executes the appropriate block based on the result.',
                'Unlike `isinstance()`, this checks the exact type and does not accept instances of subclasses.'
            ])
        })
    ]
}, {
    ...TD('Python Type Annotations', 'Type annotations allow programmers to specify the expected data types of variables, function parameters, and return values.'), lists: [
        TDE('A. Variable Type Annotation', 'A variable type annotation specifies the expected data type of a variable.', {
            ...syntax(`variable_name: data_type = value`), 
            ...codeExample(`name: str = "Maria"\nage: int = 19\ngrade: float = 95.5\nis_student: bool = True\n
print(name)\nprint(age)\nprint(grade)\nprint(is_student)`),
            ...outputExample(`Maria\n19\n95.5\nTrue`, ['`name`=> `str`', '`age`=> `int`', '`grade`=> `float`', '`is_student` => `bool` '])
        }), TDE('B. Function Parameter Type Annotation', 'Specifies the expected data type of the arguments passed to a function.', {
            ...syntax(`def function_name(parameter: data_type):\n    statements`), 
            ...codeExample(`def greet(name: str):\n    print("Hello", name)\n\ngreet("Maria")`),
            ...outputExample(`Hello Maria`, [
                '`def` defines a function.', '`greet` is the function name.', '`name` is the parameter.',
                '`: str` indicates that the parameter is expected to be a string.',
                '`greet("Maria")` calls the function with a string argument.'
            ])
        }), TDE('C. Function Return Type Annotation', 'Specifies the expected data type of the value returned by a function.', {
            ...syntax(`def function_name() -> data_type:\n    return value`, [
                '**`def`** - Defines a function.',
                '**`function_name`** - Name of the function.',
                '**`()`** - Contains function parameters.',
                '**`->`** - Introduces the return type annotation.',
                '**`data_type`** - Expected return data type.',
                '**`return`** - Returns a value from the function.'
            ]), ...codeExample(`def add_numbers() -> int:\n    return 10 + 20\n\nresult = add_numbers()\n\nprint(result)`),
            ...outputExample(`30`, [
                '`add_numbers()` defines a function without parameters.',
                '`-> int` indicates that the function is expected to return an integer.',
                '`return 10 + 20` produces the integer `30`.',
                '`result` stores the returned value.'
            ])
        }), TDE('D. Function with Parameter and Return Type Annotations', 'A function can have both parameter and return type annotations.', {
            ...syntax(`def function_name(parameter: data_type) -> return_type:\n    return value`), 
            ...codeExample(`def multiply(a: int, b: int) -> int:\n    return a * b\n\nanswer = multiply(5, 4)\n\nprint(answer)`),
            ...outputExample(`20`, [
                '`a: int` specifies that the first parameter is expected to be an integer.',
                '`b: int` specifies that the second parameter is expected to be an integer.',
                '`-> int` specifies the expected return type.',
                '`a * b` multiplies the two arguments.',
                'The function returns `20`.'
            ])
        })
    ]
}, {
    ...TD('Common Python Data Types Used in Type Checking', 'Python has several built-in data types that can be checked using `type()` and `isinstance()`.'),
    ...table(
        ['Data type', 'Description', 'Example'],
        [['int', 'Whole numbers', '25'],
        ['float', 'Decimal numbers', '25.5'],
        ['str', 'Text or characters', '"Hello"'],
        ['bool', 'Boolean values', 'True'],
        ['list', 'Ordered, mutable collection', '[1, 2, 3]'],
        ['tuple', 'Ordered, immutable collection', '(1, 2, 3)'],
        ['dict', 'Key-value collection', '{"name": "John"}'],
        ['set', 'Collection of unique elements', '{1, 2, 3}'],
        ['NoneType', 'Represents the absence of a value', 'None']]
    ), lists: [{example: {
        description: 'Checking Multiple Data Types', ...codeExample(`name = "Raien"\nage = 20\nheight = 1.66\nis_student = True\nsubjects = ["Python", "Java", "C++"]
coordinates = (10, 20)\nstudent = {"name": "Raien", "age": 20}\nnumbers = {1, 2, 3}\nresult = None\n
print(type(name))\nprint(type(age))\nprint(type(height))\nprint(type(is_student))\nprint(type(subjects))
print(type(coordinates))\nprint(type(student))\nprint(type(numbers))\nprint(type(result))`),
        ...outputExample(`<class 'str'>\n<class 'int'>\n<class 'float'>\n<class 'bool'>\n<class 'list'>
<class 'tuple'>\n<class 'dict'>\n<class 'set'>\n<class 'NoneType'>`, 'The `type()` function identifies the data type of each variable based on the value assigned to it.')
    }}]
}, {
    title: 'Advanced Python Type Checking', lists: [
        TDSCOE('A. Union Types (`|`)', 'A union type indicates that a variable or function parameter can accept more than one specified data type.', 
            `# (Python 3.10 and newer)\n\nvariable: type1 | type2`, 
            `def display_value(value: int | str) -> None:\n    print(value)\n\ndisplay_value(100)\ndisplay_value("Python")`,
            `100\nPython`, [
                '`int | str` indicates that the parameter may be an integer or a string.',
                '`None` indicates that the function does not return a meaningful value.',
                'The function accepts both supplied arguments.'
            ]
        ), TDSCOE('B. Optional Types', 'An optional type indicates that a variable or parameter can contain a specified type or `None`.', 
            `from typing import Optional\n\nvariable: Optional[data_type]`, 
            `from typing import Optional\n
def display_name(name: Optional[str]) -> None:
    if name is not None:\n        print("Name:", name)
    else:\n        print("No name provided.")\n
display_name("Maria")\ndisplay_name(None)`,
            `Name: Maria\nNo name provided.`, [
                '`Optional[str]` means `str` or `None`.',
                '`if name is not None` checks whether a name was provided.',
                'The program displays the appropriate message.',
                'In modern Python, `str | None` is an equivalent alternative.'
            ]
        ), TDE('C. List Type Checking with Annotations', 'Specifies the expected element type of a list.', {
            ...syntax(`variable: list[data_type]`), 
            ...codeExample(`numbers: list[int] = [10, 20, 30]\n\nprint(numbers)\nprint(isinstance(numbers, list))`),
            ...outputExample(`[10, 20, 30]\nTrue`, [
                '`list[int]` indicates that the list is expected to contain integers.',
                '`numbers` stores three integer values.',
                '`isinstance(numbers, list)` checks whether the object is a list.'
            ]), explanation: 'Note that `isinstance(numbers, list)` checks the container type, not the types of its individual elements. Ordinary Python runtime type checking does not enforce the `int` element annotation.'
        }), TDSCOE('D. Dictionary Type Checking with Annotations', 'Specifies the expected data types of dictionary keys and values.', 
            `variable: dict[key_type, value_type]`, `student: dict[str, int] = {\n    "age": 20,\n    "grade": 95\n}\n\nprint(student)\nprint(isinstance(student, dict))`,
            `{'age': 20, 'grade': 95}\nTrue`, [
                '`dict[str, int]` indicates that keys are expected to be strings and values are expected to be integers.',
                '`isinstance(student, dict)` checks whether the variable is a dictionary.'
            ]
        ), TDSCOE('E. Tuple Type Checking with Annotations', 'Specifies the expected types and arrangement of elements in a tuple.', 
            `variable: tuple[type1, type2]`, `student: tuple[str, int] = ("Maria", 20)\n\nprint(student)\nprint(isinstance(student, tuple))`,
            `('Maria', 20)\nTrue`, [
                '`tuple[str, int]` indicates that the first element is expected to be a string and the second an integer.',
                '`isinstance(student, tuple)` confirms that the object is a tuple.'
            ]
        )
    ]
}, TDE(
    'Static Type Checking Using a Type Checker', [
        'A static type checker is a tool that analyzes Python code and identifies possible type inconsistencies without executing the program normally.',
        <>One example is <u><a href="https://mypy.readthedocs.io/en/stable/?utm_source=chatgpt.com">Mypy</a></u></>
    ], [{
        ...syntax(`mypy filename.py`),
        ...codeExample(`def add_numbers(a: int, b: int) -> int:\n    return a + b\n\nresult = add_numbers(10, 20)\n\nprint(result)`, null, 'Create a file named `example.py`'),
        outputExamples: [
            output('mypy example.py', '', 'Run'), 
            output('Success: no issues found in 1 source file', '', 'Expected output when no type errors are found')
        ], explanations: [
            '`mypy` analyzes the type annotations.',
            'It checks whether the function arguments and return value are consistent with the declared types.',
            'It reports that no type errors were detected.'
        ]
    }, {
        description: 'Example with a Type Error',
        ...codeExample(`def greet(name: str) -> str:\n    return "Hello " + name\n\nresult = greet(100)\n\nprint(result)`),
        ...outputExample(`error: Argument 1 to "greet" has incompatible type "int"; expected "str"`, [
            'The function expects a string argument.','The program passes an integer (`100`).','Mypy identifies the type mismatch during static analysis.'
        ], 'Expected Mypy output (wording may vary by version)'),
        explanation: '**Important distinction:** Without a static checker, Python does not reject the call simply because it conflicts with the annotation. In this example, execution would encounter a `TypeError` when attempting to concatenate a string and an integer.'
    }]
), {
    title: 'Differences Between Common Python Type Checking Functions', example: {
        description: 'Important differences: `type()` vs. `isinstance()` (Consider this example)',
        ...codeExample(`class Animal:\n    pass\n\nclass Dog(Animal):\n    pass\n\nmy_dog = Dog()\n\nprint(type(my_dog) is Animal)\nprint(isinstance(my_dog, Animal))`),
        ...outputExample(`False\nTrue`, [
            '`type(my_dog) is Animal` returns `False` because the exact type is `Dog`, not `Animal`.',
            '`isinstance(my_dog, Animal)` returns `True` because `Dog` inherits from `Animal`.',
            '**Remember:** Use `type()` when you need the exact type. Use `isinstance()` when checking whether an object belongs to a type or its subclasses.'
        ])
    }, ...table(
        ['Function', 'Purpose', 'Example'],
        [['type()', 'Returns the exact type of an object.', 'type(10)'],
        ['isinstance()', 'Checks whether an object belongs to a type or subclass.', 'isinstance(10, int)'],
        ['issubclass()', 'Checks whether a class inherits from another class.', 'issubclass(bool, int)'],
        ['mypy', 'Statically analyzes type annotations.', 'mypy example.py']]
    )
}, {
    title: 'Common Mistakes in Python Type Checking', ...table(
        ['Mistake', 'Incorrect example', 'Correct approach'],
        [['Using = instead of == for comparison', 'age = 20 inside a comparison', 'age == 20'],
        ['Checking a value using the wrong type', 'isinstance("20", int)', 'isinstance("20", str)'],
        ['Assuming annotations enforce types', 'age: int = "20"', 'Use a static checker or explicit runtime validation.'],
        ['Confusing type() and isinstance()', 'Using type() for inheritance checks', 'Use isinstance().'],
        ['Assuming a list annotation validates elements', 'numbers: list[int] = ["a", "b"]', 'Use static analysis or explicit element validation.']], 
        '**Additional note:** `isinstance([1, 2], list[int])` raises a `TypeError`. Parameterized generic types such as `list[int]` are intended for annotations, not direct use as the second argument of `isinstance()`.'
    )
}, TDE('Python Type Checking Cheat Sheet', 'Quick syntax reference', {
    codeExamples: [
        code('type(variable)', null, '1. Check the type of a variable'),
        code('isinstance(value, int)', null, '2. Check whether a value is an integer'),
        code('isinstance(value, (int, float))', null, '3. Check multiple possible types'),
        code('issubclass(Dog, Animal)', null, '4. Check class inheritance'),
        code('age: int = 20', null, '5. Declare a variable type'),
        code('def greet(name: str):\n    print(name)', null, '6. Declare a function parameter type'),
        code('def get_age() -> int:\n    return 20', null, '7. Declare a function return type'),
        code('value: int | str', null, '8. Allow multiple types'),
        code('name: str | None', null, '9. Allow a value or None'),
        code('numbers: list[int]', null, '10. Declare a list type'),
        code('student: dict[str, int]', null, '11. Declare a dictionary type'),
        code('mypy example.py', null, '12. Run a static type checker'),
    ]
}), keyTakeways([
    'Python Type Checking identifies and examines the data types of objects and values.',
    'Dynamic type checking occurs during program execution.',
    'Static type checking analyzes code using tools before normal execution.',
    '`type()` identifies the exact type of an object.',
    '`isinstance()` checks whether an object belongs to a specified type.',
    '`issubclass()` checks the inheritance relationship between classes.',
    'Type annotations specify the expected types of variables, parameters, and return values.',
    'Union types allow multiple acceptable data types.',
    'Optional types allow a value to have a specified type or `None`.',
    'Mypy is an example of a static type-checking tool.',
    'Python does not automatically enforce ordinary type annotations at runtime.'
]), links([
    '[Python Built-in Types Documentation](https://docs.python.org/3.12/library/stdtypes.html?utm_source=chatgpt.com) – Explains Python\'s built-in data types.',
    '[Python Typing Module Documentation](https://docs.python.org/3.12/library/typing.html?utm_source=chatgpt.com) – Explains type hints and annotations.',
    '[PEP 484 – Type Hints](https://peps.python.org/pep-0484/?utm_source=chatgpt.com) – Describes the Python type hinting system.',
    '[Python Type Narrowing Guide](https://typing.python.org/en/latest/guides/type_narrowing.html?utm_source=chatgpt.com) – Explains how type checkers interpret conditional type checks.',
    '[Mypy Documentation](https://mypy.readthedocs.io/en/stable/?utm_source=chatgpt.com) – Explains static type checking.'
])]