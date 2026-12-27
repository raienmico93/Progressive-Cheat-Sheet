import { type Components } from "../../../../components/Documentation";
import { TD, TDSCOE } from "../../../../components/Reusable";

export const PythonDataTypes: Components[] = [{
    ...TD('Python Variable Data Types', [
        'A data type identifies the category of value that a variable refers to. It determines what kind of information is represented and what operations can be performed on it.',
        'Python has several built-in data types that can be assigned to variables.'
    ]), lists: [
        TDSCOE('A. Integer (`int`)', 'An integer is a whole number that does not contain a decimal point. It can be positive, negative, or zero.',
            `variable_name = 1`, `age = 18\n\nprint(age)\nprint(type(age))`,
            `18\n<class 'int'>`, ['`age` is the variable name.', '`18` is an integer value.', '`type()` identifies the data type of the variable.', 'Python identifies the value as `int`.']
        ), TDSCOE('B. Float (`float`)', 'A float is a numerical data type that represents a number with a decimal point.',
            `variable_name = 1.10`, `price = 99.50\n\nprint(price)\nprint(type(price))`,
            `99.5\n<class 'float'>`, 'The variable `price` stores a floating-point number. Python identifies its data type as `float`.'
        ), TDSCOE('C. String (`str`)', 'A string is a sequence of characters used to represent text. Strings are enclosed in single quotation marks, double quotation marks, or triple quotation marks.',
            `variable_name = "text"`, `name = "Maria"\n\nprint(name)\nprint(type(name))`,
            `Maria\n<class 'str'>`, 'The variable `name` stores the text `"Maria"`. Python identifies its data type as `str`.'
        ), TDSCOE('D. Boolean (`bool`)', 'A Boolean is a data type that represents one of two logical values: `True` or `False`.',
            `variable_name = True\n\nvariable_name = False`, `is_student = True\n\nprint(is_student)\nprint(type(is_student))`,
            `True\n<class 'bool'>`, 'The variable `is_student` stores the Boolean value `True`, indicating a true condition.'
        ), TDSCOE('E. List (`list`)', 'A list is an ordered and mutable collection of elements. It can contain multiple values, including values of different data types.',
            `variable_name = [value1, value2, value3]`, `fruits = ["Apple", "Banana", "Mango"]\n\nprint(fruits)\nprint(type(fruits))`,
            `['Apple', 'Banana', 'Mango']\n<class 'list'>`, 'The variable `fruits` stores three elements in a list. Square brackets `[]` are used to create a list.'
        ), TDSCOE('F. Tuple (`tuple`)', 'A tuple is an ordered collection of elements that cannot be modified after creation. It is considered immutable.',
            `variable_name = (value1, value2, value3)`, `colors = ("Red", "Blue", "Green")\n\nprint(colors)\nprint(type(colors))`,
            `('Red', 'Blue', 'Green')\n<class 'tuple'>`, 'The variable `colors` stores three elements in a tuple. Parentheses `()` are commonly used to define tuples.'
        ), TDSCOE('G. Dictionary (`dict`)', 'A dictionary is a collection of key-value pairs. Each key is associated with a corresponding value.',
            `variable_name = {\n    "key1": value1,\n    "key2": value2\n}`, `student = {\n    "name": "John",\n    "age": 18,\n    "grade": 95\n}\n\nprint(student)\nprint(type(student))`,
            `{'name': 'John', 'age': 18, 'grade': 95}\n<class 'dict'>`, <>The variable `student` stores information using key-value pairs.<ul>
                <li><b>name</b> is a key with the value `"John"`.</li><li><b>age</b>is a key with the value `18`.</li><li><b>grade</b>` is a key with the value `95`.</li>
            </ul></>
        ), TDSCOE('H. Set (`set`)', 'A set is an unordered collection of unique elements. Duplicate values are automatically removed.',
            `variable_name = {value1, value2, value3}`, `numbers = {1, 2, 3, 2, 1}\n\nprint(numbers)\nprint(type(numbers))`,
            `{1, 2, 3}\n<class 'set'>`, 'The variable `numbers` stores unique elements. Duplicate values are removed automatically. The order of elements in a set is not guaranteed.'
        ), TDSCOE('I. None (`NoneType`)', '`None` represents the absence of a value or a null value in Python.',
            `variable_name = None`, `result = None\n\nprint(result)\nprint(type(result))`,
            `None\n<class 'NoneType'>`, 'The variable `result` currently has no assigned meaningful value. Python identifies its data type as `NoneType`.'
        ), TDSCOE( 'J. Complex ( complex )' , 'A complex number consists of a real part and an imaginary part, written with a \'j\' as the imaginary unit. , variable_name = 1 + 2j' , 
            '', 'z = 3 + 4j\n\nprint(z)\nprint(type(z))' , '(3+4j)\n<class complex >' , 
            'The variable z stores a complex number with a real part of 3 and an imaginary part of 4j. Python identifies its data type as complex .' 
        ), TDSCOE( 'K. Range ( range )' , 'A range represents an immutable sequence of numbers, commonly used for looping a specific number of times in for loops.' , 
            'variable_name = range(start, stop, step)' , 'nums = range(1, 5)\n\nprint(list(nums))\nprint(type(nums))' , '[1, 2, 3, 4]\n<class range >' , 
            'The variable nums generates numbers from 1 up to (but not including) 5. Python identifies its data type as range . '
        ), TDSCOE( 'L. Frozen Set ( frozenset )' , 'A frozenset is an immutable version of a Python set. Once created, its unique elements cannot be added or removed.' , 
            'variable_name = frozenset([value1, value2])' , 'vowels = frozenset([ a , e , i ])\n\nprint(vowels)\nprint(type(vowels))' , 'frozenset({ a , e , i })\n<class frozenset >' , 
            'The variable vowels stores an unchangeable collection of unique elements. Python identifies its data type as frozenset .' 
        ), TDSCOE( 'M. Bytes ( bytes )' , 'Bytes represent an immutable sequence of single bytes (integers from 0 to 255), often used for binary data like images or files.', 
            'variable_name = b text' , 'data = b Hello \n\nprint(data)\nprint(type(data))' , 'b Hello \n<class bytes > ', 
            'The variable data stores a sequence of bytes prefixed with b. Python identifies its data type as bytes .' 
        ), TDSCOE( 'N. Bytearray ( bytearray )' , 'A bytearray is a mutable sequence of bytes, allowing you to modify individual byte values after creation.' , 
            'variable_name = bytearray(size) ', 'arr = bytearray(3)\n\nprint(arr)\nprint(type(arr))' , 'bytearray(b \x00\x00\x00 )\n<class bytearray >' , 
            'The variable arr creates a modifiable array of 3 zero-filled bytes. Python identifies its data type as bytearray . '
        ), TDSCOE( 'O. Memoryview ( memoryview )' , 'A memoryview allows Python code to access the internal binary data of an object (like bytes or bytearray) without copying it.' , 
            'variable_name = memoryview(bytes_object)' , 'view = memoryview(b ABC )\n\nprint(view[0])\nprint(type(view))' , '65\n<class memoryview >' , 
            'The variable view accesses the memory of the bytes object directly, returning 65 (the ASCII value of A). Python identifies its data type as memoryview . '
        )
    ]
}]