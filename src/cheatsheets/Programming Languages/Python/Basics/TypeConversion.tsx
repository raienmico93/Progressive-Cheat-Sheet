import { type Components } from "../../../../components/Documentation";
import { codeExample, keyTakeways, links, outputExample, syntax, table, TD, TDE, TDSCOE } from "../../../../components/Reusable";

export const PythonTypeConversion: Components[] = [TDE(
    'What is Python Type Conversion?', [
        '**Python Type Conversion** is the process of changing a value from one data type into another data type.',
        'It allows programmers to convert data into a format suitable for mathematical calculations, comparisons, data storage, and other programming operations.',
        'For example, a number stored as a string can be converted into an integer so that mathematical operations can be performed.'
    ], {
        ...codeExample(`number = "25"\n\nconverted_number = int(number)\n\nprint(converted_number)\nprint(type(converted_number))`, [
            '`number = "25"` stores the value `25` as a string.','`int(number)` converts the string into an integer.','`converted_number` stores the converted value.',
            '`print()` displays the value.','`type()` identifies the data type of the value.'
        ]), ...outputExample(`25\n<class 'int'>`),
        explanation: 'Python provides built-in functions such as `int()`, `float()`, `str()`, `bool()`, `list()`, `tuple()`, `set()`, and `dict()` for type conversion.'
    }
), {
    ...TD('Types of Python Type Conversion', [
        '**Implicit Type Conversion:** Python automatically converts a value from one compatible data type to another during an operation.',
        '**Explicit Type Conversion (Type Casting):** The programmer manually converts a value using built-in conversion functions.'
    ]), definition: 'Python type conversion is commonly classified into two major categories:', lists: [
        TDE('A. Implicit Type Conversion', [
            'Implicit Type Conversion is the automatic conversion of one data type into another by Python without requiring the programmer to use a conversion function.',
            'It commonly occurs when performing arithmetic operations involving compatible numeric types.'
        ], [{
            ...syntax(`variable = value1 + value2`, [
                '**`variable`** - Stores the result.','**`value1`** - First operand.','**`+`** - Addition operator.',
                '**`value2`** - Second operand.','**Automatic conversion** - Python adjusts compatible numeric types during the operation.'
            ]), description: 'Integer to Float', ...codeExample(`number1 = 10\nnumber2 = 5.5\n
result = number1 + number2\n
print(result)\nprint(type(result))`),
            ...outputExample(`15.5\n<class 'float'>`, [
                '`number1` contains an integer (`10`).',
                '`number2` contains a floating-point number (`5.5`).',
                'Python automatically converts the integer to a float for the arithmetic operation.',
                'The result is `15.5`, which is a float.'
            ])
        }, {description: 'Integer and Float Multiplication', ...codeExample(`a = 4\nb = 2.5\n
result = a * b\n
print(result)\nprint(type(result))`),
            ...outputExample(`10.0\n<class 'float'>`, 
            'Python automatically handles the different numeric types during multiplication. The result is a float because one operand is a float.')
        }]), TDE('B. Explicit Type Conversion (Type Casting)', [
            'Explicit Type Conversion is the process of manually converting a value from one data type into another using Python\'s built-in conversion functions.',
            'Unlike implicit conversion, the programmer specifies the target data type.'
        ], [{
            ...syntax(`variable = target_data_type(value)`, [
                '**`variable`** - Stores the converted value.',
                '**`target_data_type`** - The desired data type, such as `int`, `float`, or `str`.',
                '**`value`** - The original value to be converted.',
                '**`()`** - Contains the value passed to the conversion function.'
            ]), ...codeExample(`age = "18"\n\nconverted_age = int(age)\n\nprint(converted_age)\nprint(type(converted_age))`),
            ...outputExample(`18\n<class 'int'>`, 
                'The `int()` function manually converts the string `"18"` into an integer. The converted value can now be used in numerical calculations.'
            )
        }])
    ]
}, {
    ...TD('Common Python Type Conversion Functions', 'The following are the most commonly used Python type conversion functions, including their definitions, syntax, components, examples, outputs, and explanations.'), 
    lists: [TDE('A. `int()` – Integer Conversion', 'The `int()` function converts a value into an integer (a whole number without a decimal portion), provided the value can be converted.', [{
        description: 'String to Integer', ...codeExample(`result = int("100")\n
print(result)
print(type(result))`),
        ...outputExample(`100\n<class 'int'>`, 'The string `"100"` is converted into the integer `100`.')
    }, {description: 'Float to Integer', ...codeExample(`result = int(15.75)\n
print(result)
print(type(result))`),
        ...outputExample(`15\n<class 'int'>`, 'The `int()` function removes the fractional portion instead of rounding the number. Therefore, `15.75` becomes `15`.')
    }, {description: 'Binary String to Integer', 
        ...codeExample(`result = int("1010", 2)\n\nprint(result)`),
        ...outputExample(`10`, 'The second argument, `2`, specifies that the string represents a binary number (base 2). Its decimal equivalent is `10`.')
    }]), TDE('B. `float()` – Floating-Point Conversion', 'The `float()` function converts a value into a floating-point number, which can contain a decimal portion.', [{
        description: 'Integer to Float', ...codeExample(`result = float(25)\n
print(result)
print(type(result))`),
        ...outputExample(`25.0\n<class 'float'>`, 'The integer `25` is converted into the floating-point number `25.0`.')
    }, {description: 'String to Float', ...codeExample(`result = float("12.75")\n
print(result)
print(type(result))`),
        ...outputExample(`12.75\n<class 'float'>`, 'The string `"12.75"` is converted into a floating-point number.')
    }]), TDE('C. `str()` – String Conversion', 'The `str()` function converts a value into its string representation.', [{
        description: 'Integer to String', ...codeExample(`result = str(500)\n
print(result)
print(type(result))`),
        ...outputExample(`500\n<class 'str'>`, 'The integer `500` is converted into the string `"500"`. It is now text rather than a numerical value.')
    }, {description: 'Float to String', ...codeExample(`result = str(99.50)\n
print(result)
print(type(result))`),
        ...outputExample(`99.5\n<class 'str'>`, 'The floating-point value is converted into a string. Notice that Python does not preserve the trailing zero in the original numeric representation.')
    }, {description: 'Boolean to String', ...codeExample(`result = str(True)\n
print(result)
print(type(result))`),
        ...outputExample(`True\n<class 'str'>`, 'The Boolean value `True` becomes the string `"True"`.')
    }]), TDE('D. `bool()` – Boolean Conversion', 'The `bool()` function converts a value into a Boolean value, either `True` or `False`.', [{
        description: 'Integer to Boolean', ...codeExample(`result = bool(1)\n
print(result)
print(type(result))`),
        ...outputExample(`True\n<class 'bool'>`, 'The integer `1` is converted into `True` because nonzero numbers are considered truthy.')
    }, {description: 'Zero to Boolean', ...codeExample(`result = bool(0)\n\nprint(result)`),
        ...outputExample(`False`, 'The integer `0` is converted into `False`.')
    }, {description: 'String to Boolean', ...codeExample(`result = bool("")\n\nprint(result)`),
        ...outputExample(`False`, 'An empty string is considered false.')
    }, {description: '**Important:** A non-empty string, including `"False"` or `"0"`, converts to `True`.', 
        ...codeExample(`print(bool("False"))\nprint(bool("0"))`),
        ...outputExample(`True\nTrue`, 'This happens because Python checks whether the string is empty, not whether its text represents a Boolean value.')
    }]), TDE('E. `list()` – List Conversion', ['The `list()` function converts an iterable, such as a string, tuple, or set, into a list.', 
        'A list is an ordered and mutable collection of elements.'], [{
        description: 'Tuple to List', ...codeExample(`result = list((10, 20, 30))\n
print(result)
print(type(result))`),
        ...outputExample(`[10, 20, 30]\n<class 'list'>`, 'The tuple `(10, 20, 30)` is converted into a list `[10, 20, 30]`.')
    }, {description: 'String to List', ...codeExample(`result = list("PYTHON")\n\nprint(result)`),
        ...outputExample(`['P', 'Y', 'T', 'H', 'O', 'N']`, 'Each character in the string becomes an individual element in the list.')
    }]), TDE('F. `tuple()` – Tuple Conversion', ['The `tuple()` function converts an iterable into a tuple.',
        'A tuple is an ordered and immutable collection of elements.'], [{
        description: 'List to Tuple', ...codeExample(`result = tuple([10, 20, 30])\n
print(result)
print(type(result))`),
        ...outputExample(`(10, 20, 30)\n<class 'tuple'>`, 'The list is converted into a tuple. Its elements remain in the same order.')
    }, {description: 'String to Tuple', ...codeExample(`result = tuple("CAT")\n\nprint(result)`),
        ...outputExample(`('C', 'A', 'T')`, 'Each character in the string becomes an individual tuple element.')
    }]), TDE('G. `set()` – Set Conversion', ['The `set()` function converts an iterable into a set.',
        'A set is an unordered collection of unique elements. Duplicate values are automatically removed.'], [{
        description: 'List to Set', ...codeExample(`result = set([10, 20, 20, 30, 30])\n
print(result)
print(type(result))`),
        ...outputExample(`{10, 20, 30}\n<class 'set'>`, 'Duplicate values are removed when the list is converted into a set. Sets do not guarantee a particular display order.')
    }, {description: 'String to Set', ...codeExample(`result = set("HELLO")\n\nprint(result)`),
        ...outputExample(`{'H', 'E', 'L', 'O'}`, 'Each character becomes a set element. The repeated letter `L` appears only once.')
    }]), TDE('H. `dict()` – Dictionary Conversion', ['The `dict()` function creates a dictionary from a suitable collection of key-value pairs or another mapping.',
        'A dictionary stores information using keys and their corresponding values.'], [{
        description: 'List of Tuples to Dictionary', ...codeExample(`result = dict([\n    ("name", "John"),\n    ("age", 20),\n    ("course", "BSIT")\n])\n
print(result)
print(type(result))`),
        ...outputExample(`{'name': 'John', 'age': 20, 'course': 'BSIT'}\n<class 'dict'>`, [
            'Each tuple contains a key and a corresponding value.',
            '`dict()` converts the collection into a dictionary.',
            'The first item becomes the key, and the second item becomes its value.'
        ])
    }, {description: 'List of Key-Value Pairs', ...codeExample(`result = dict([\n    ["id", 101],\n    ["name", "Maria"]\n])\n
print(result)`),
        ...outputExample(`{'id': 101, 'name': 'Maria'}`, 'The nested lists are converted into dictionary entries because each inner list contains a key-value pair.')
    }]), TDE('I. `complex()` – Complex Number Conversion', ['The `complex()` function creates a complex number containing a real part and an imaginary part.',
        'A complex number is represented using the letter `j` in Python.'], [{
            ...syntax(`complex(real, imaginary)`, [
                '`complex` – Built-in complex number constructor.',
                '`real` – The real component.',
                '`imaginary` – The imaginary component; optional and defaults to zero.',
                '`()` – Contains the arguments.'
            ]), description: 'Integer to Complex Number', ...codeExample(`result = complex(10)\n
print(result)
print(type(result))`),
        ...outputExample(`(10+0j)\n<class 'complex'>`, 'The integer `10` becomes a complex number with a real component of `10` and an imaginary component of `0`.')
    }, {description: 'Real and Imaginary Components', ...codeExample(`result = complex(5, 3)\n\nprint(result)`),
        ...outputExample(`(5+3j)`, 'The number `5` is the real component, while `3` is the imaginary component.')
    },])]
}, {
    ...TD('Other Useful Python Conversion Functions', 'Aside from the commonly used functions, Python also provides additional conversion-related functions.'), 
    ...table(
        ['Function', 'Definition', 'Example', 'Output'],
        [['bytes()', 'Creates an immutable bytes object.', 'bytes([65, 66])', "b'AB'"],
        ['bytearray()', 'Creates a mutable bytes object.', 'bytearray([65, 66])', "bytearray(b'AB')"],
        ['frozenset()', 'Creates an immutable set.', 'frozenset([1, 2, 2])', 'frozenset({1, 2})'],
        ['chr()', 'Converts an integer Unicode code point into a character.', 'chr(65)', "'A'"],
        ['ord()', 'Converts a single character into its Unicode code point.', "ord('A')", '65'],
        ['hex()', 'Converts an integer into a hexadecimal string.', 'hex(255)', "'0xff'"],
        ['oct()', 'Converts an integer into an octal string.', 'oct(8)', "'0o10'"],
        ['bin()', 'Converts an integer into a binary string.', 'bin(10)', "'0b1010'"]]
    ), lists: [{example: {description: '`chr()` and `ord()`', ...codeExample(`letter = chr(65)\nnumber = ord('A')\n
print(letter)\nprint(number)`), ...outputExample(`A\n65`, [
        '`chr(65)` converts Unicode code point 65 into the character `A`.',
        '`ord(\'A\')` performs the reverse operation and returns 65.'
    ])}}]
}, {
    ...TD('Summary of Python Type Conversion Functions', 'This table provides a quick reference for the most important conversion functions.'), ...table(
        ['Function', 'Converts into', 'Example'],
        [['int()', 'Integer', 'int("25") → 25'], ['float()', 'Float', 'float("5.5") → 5.5'], ['str()', 'String', 'str(100) → "100"'],
        ['bool()', 'Boolean', 'bool(1) → True'], ['list()', 'List', 'list((1, 2)) → [1, 2]'], ['tuple()', 'Tuple', 'tuple([1, 2]) → (1, 2)'],
        ['set()', 'Set', 'set([1, 2, 2]) → {1, 2}'], ['dict()', 'Dictionary', 'dict([("a", 1)]) → {\'a\': 1}'], ['complex()', 'Complex', 'complex(2, 3) → (2+3j)'],
        ['bytes()', 'Bytes', "bytes([65, 66]) → b'AB'"], ['bytearray()', 'Byte array', 'bytearray([65, 66])'], ['frozenset()', 'Immutable set', 'frozenset([1, 2])'],
        ['chr()', 'Character', "chr(65) → 'A'"], ['ord()', 'Integer code point', "ord('A') → 65"], ['bin()', 'Binary string', "bin(10) → '0b1010'"],
        ['oct()', 'Octal string', "oct(8) → '0o10'"], ['hex()', 'Hexadecimal string', "hex(255) → '0xff'"]]
    )
}, {
    title: 'Difference Between Implicit and Explicit Type Conversion', ...table(
        ['Basis', 'Implicit Conversion', 'Explicit Conversion'],
        [['Meaning', 'Automatic conversion', 'Manual conversion'],
        ['Performed by', 'Python interpreter', 'Programmer'],
        ['Conversion function', 'Not explicitly required', 'Uses conversion functions'],
        ['Control', 'Handled automatically', 'Controlled by programmer'],
        ['Example', '10 + 2.5', 'int("10")'],
        ['Result', '12.5', '10']], <>Important distinction:<ul>
            <li>Implicit conversion generally happens between compatible numeric types.</li>
            <li>Explicit conversion allows programmers to specify the target type.</li>
            <li>Not every conversion is possible. Some conversions produce errors.</li>
        </ul></>
    )
}, {
    ...TD('Common Errors in Python Type Conversion', 'When converting values, programmers may encounter errors if the supplied value is incompatible with the target data type.'), lists: [{
        ...TDE('A. ValueError', 'A `ValueError` occurs when a function receives a value of an acceptable general type but cannot convert that particular value.', {
            ...codeExample(`number = "Hello"\n\nresult = int(number)\n\nprint(result)`),
            ...outputExample(`ValueError: invalid literal for int() with base 10: 'Hello'`, 'The `int()` function cannot convert `"Hello"` into an integer because it does not represent a valid integer value.')
        })
    }, {
        ...TDE('B. TypeError', 'A `TypeError` occurs when an operation or function receives an object of an inappropriate type.', [{
            ...codeExample(`number = 10\nname = "John"\n\nresult = number + name\n\nprint(result)`),
            ...outputExample(`TypeError: unsupported operand type(s) for +: 'int' and 'str'`, 'Python cannot directly add an integer and a string using the `+` operator.')
        }, {description: 'Corrected example',
            ...codeExample(`number = 10\nname = "John"\n\nresult = str(number) + name\n\nprint(result)`),
            ...outputExample(`10John`, 'The integer is converted into a string using `str()`, allowing both values to be concatenated.')
        }])
    }, {
        ...TDE('C. Conversion of an Empty String to an Integer', '', {
            ...codeExample(`number = ""\n\nresult = int(number)\n\nprint(result)`),
            ...outputExample(`ValueError: invalid literal for int() with base 10: ''`, 'An empty string does not contain a valid integer representation. Therefore, Python raises a `ValueError`.')
        })
    }]
}, TDSCOE('Practical Application of Python Type Conversion', [
        'Type conversion is especially useful when accepting user input.',
        'In Python, the `input()` function returns the entered value as a string, even when the user enters a number.'
    ], '', `# Example: Simple Addition Program\n
number1 = input("Enter first number: ")
number2 = input("Enter second number: ")\n
result = int(number1) + int(number2)\n
print("Sum:", result)`, `Enter first number: 10\nEnter second number: 20\nSum: 30`, [
        '`input()` receives the user\'s entries as strings.',
        '`int(number1)` converts the first entry into an integer.',
        '`int(number2)` converts the second entry into an integer.',
        'The `+` operator adds the two integers.',
        '`print()` displays the calculated sum.',
        'Without type conversion, using `+` on the two original strings would concatenate them and produce `1020` instead of `30`.'
    ]
), keyTakeways([
    'Type conversion changes a value from one data type into another.',
    'Python type conversion has two major categories: implicit and explicit.',
    'Implicit conversion is performed automatically by Python.',
    'Explicit conversion is performed manually using built-in functions.',
    '`int()` converts compatible values into integers.',
    '`float()` converts compatible values into floating-point numbers.',
    '`str()` converts values into strings.',
    '`bool()` converts values into Boolean representations.',
    '`list()`, `tuple()`, and `set()` convert iterables into different collection types.',
    '`dict()` creates dictionaries from suitable key-value pair data.',
    '`complex()` creates complex numbers.',
    'Invalid conversions can produce errors such as `ValueError` and `TypeError`.',
    'Type conversion is important when processing user input and performing mathematical calculations.'
]), links([
    '[Python Official Documentation – Built-in Functions](https://docs.python.org/3.15/builtins/functions.html?utm_source=chatgpt.com) – Explains Python\'s built-in conversion functions.',
    '[Python Official Documentation – Built-in Types](https://docs.python.org/3/builtins/stdtypes.html?utm_source=chatgpt.com) – Discusses numeric types, Boolean types, and other built-in data types.',
    '[Python Official Documentation – Data Model](https://docs.python.org/3.15/reference/datamodel.html?utm_source=chatgpt.com) – Explains Python objects and their underlying behavior.',
    '[Python Programming FAQ](https://docs.python.org/3/faq/programming.html?utm_source=chatgpt.com) – Discusses common conversion operations and potential errors.',
    '[How to Think Like a Computer Scientist: Learning with Python 3](https://python.camden.rutgers.edu/python_resources/thinkcspy3.pdf?utm_source=chatgpt.com#page=92) – Provides additional explanations and practical examples of type conversion.'
])]
