import { type Components } from "../../../../components/Documentation"

export const PythonIterators: Components[] = [
    {
        title: "Python Iterators",
        definitions: [
            "An iterator is an object that enables traversal through a sequence of elements, exposing a consistent interface to access elements one at a time without exposing the underlying representation.",
            "In Python, an iterator is an object that implements the iterator protocol, consisting of the __iter__() and __next__() methods. The __iter__() method returns the iterator object itself, and the __next__() method returns the next item from the sequence. When no more items are available, __next__() raises the StopIteration exception.",
            "Think of an iterator like a bookmark in a book. You can always ask 'what's the next page?' and move forward one page at a time. You don't need to know how many pages there are or what's on them in advance; you just keep turning pages until you reach the end."
        ],
        lists: [
            {
                title: "Iterator Protocol and Built-in Iterators",
                definitions: [
                    "The iterator protocol is a set of two methods, __iter__() and __next__(), that define how an object behaves as an iterator in Python.",
                    "An object is an iterator if it implements both __iter__() (returns the iterator object itself) and __next__() (returns the next element or raises StopIteration). Built-in iterators include those returned by iter() on lists, strings, dictionaries, files, and other iterables.",
                    "Imagine a vending machine: you press a button (next) to get one item at a time. The machine knows its internal stock and gives you items until it's empty (raises StopIteration). The machine itself is the iterator."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic usage of iter() and next() on a list",
                                    code: `# Create an iterator from a list
my_list = [1, 2, 3]
it = iter(my_list)   # returns list_iterator object

# Manually call next()
print(next(it))   # 1
print(next(it))   # 2
print(next(it))   # 3
# print(next(it)) # raises StopIteration`,
                                    explanations: [
                                        "iter(list) returns an iterator object for the list.",
                                        "next(iterator) returns the next item; when none left, raises StopIteration.",
                                        "The iterator is now exhausted; further next() calls will raise StopIteration."
                                    ]
                                },
                                {
                                    description: "General syntax for iterator protocol methods in a class",
                                    code: `class MyIterator:
    def __iter__(self):
        return self
    
    def __next__(self):
        # return next item or raise StopIteration
        pass`,
                                    explanations: [
                                        "__iter__ returns self to indicate the object is its own iterator.",
                                        "__next__ contains logic to return next element and raise StopIteration at end."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Manual iteration over a list using the iterator protocol",
                                codeExamples: [
                                    {
                                        description: "Complete script demonstrating iter() and next()",
                                        code: `# Step 1: Define a list
numbers = [10, 20, 30, 40]

# Step 2: Obtain an iterator
num_iter = iter(numbers)

# Step 3: Use next() in a loop until StopIteration
while True:
    try:
        value = next(num_iter)
        print(f"Got: {value}")
    except StopIteration:
        print("End of iteration")
        break`,
                                        explanations: [
                                            "The while True loop repeatedly calls next().",
                                            "Inside try, we attempt to get the next item; on success, print it.",
                                            "When next() raises StopIteration, the except block executes, prints message, and breaks loop.",
                                            "Output lines: Got: 10, Got: 20, Got: 30, Got: 40, End of iteration."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Got: 10
Got: 20
Got: 30
Got: 40
End of iteration`,
                                    explanations: [
                                        "Each next() returns the next list element.",
                                        "After the fourth element, the iterator is exhausted, so the next call raises StopIteration.",
                                        "The exception is caught and the loop terminates."
                                    ]
                                },
                                explanations: [
                                    "This example shows explicit handling of the iterator protocol.",
                                    "Using iter() and next() gives fine-grained control over iteration.",
                                    "The for loop would have done this automatically."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Reading a large file line by line using a file iterator to avoid loading the entire file into memory.",
                            "Iterating over the keys or values of a dictionary without creating a separate list.",
                            "Consuming a stream of data from a network socket or sensor one chunk at a time.",
                            "Implementing a custom sequence that yields values lazily, such as a database cursor that fetches rows on demand.",
                            "Using the iter(callable, sentinel) form to read blocks from a binary file until an empty bytes object is returned."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Calling next() after iterator is exhausted",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `it = iter([1,2,3])
print(next(it))
print(next(it))
print(next(it))
print(next(it))  # raises StopIteration`,
                                        explanations: [
                                            "The iterator only has three elements.",
                                            "The fourth next() call attempts to get a non-existent item, causing StopIteration.",
                                            "Without a try-except, this stops the program with an exception traceback."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `it = iter([1,2,3])
for _ in range(3):
    print(next(it))

# Or use for loop:
for x in it:  # but note: it is exhausted now, so this loop does nothing
    print(x)

# Better: create a new iterator
it = iter([1,2,3])
for x in it:
    print(x)`,
                                        explanations: [
                                            "The for loop automatically stops when StopIteration is raised.",
                                            "If you need to iterate again, create a new iterator.",
                                            "Note: after the first manual three next() calls, the iterator is exhausted; reusing it in a for loop yields nothing."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "StopIteration is not an error; it's a signal that iteration is complete.",
                                    "Always handle or let for loop manage it.",
                                    "If you need to restart, obtain a fresh iterator from the iterable."
                                ]
                            },
                            {
                                description: "Modifying a collection while iterating over it",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `lst = [1,2,3,4]
for x in lst:
    if x == 2:
        lst.remove(x)  # modifies list during iteration`,
                                        explanations: [
                                            "Removing items while iterating can skip elements or cause runtime errors.",
                                            "The iterator's internal index gets out of sync with the modified list.",
                                            "For dict, modifying size during iteration raises RuntimeError: dictionary changed size during iteration."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `lst = [1,2,3,4]
# Iterate over a copy
for x in lst[:]:
    if x == 2:
        lst.remove(x)
# Or use list comprehension to create new list
lst = [x for x in lst if x != 2]`,
                                        explanations: [
                                            "Iterate over a slice copy to avoid modifying the same list being iterated.",
                                            "Alternatively, build a new list with desired elements.",
                                            "For dictionaries, iterate over list(d.keys()) or use dict comprehension."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Mutating an iterable during iteration is generally unsafe.",
                                    "The iterator does not detect changes, leading to unpredictable behavior.",
                                    "Best practice: never modify the collection you're iterating over; create a copy or collect changes."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Iterator Types - https://docs.python.org/3/library/stdtypes.html#iterator-types",
                            "Python Official Documentation - iter() function - https://docs.python.org/3/library/functions.html#iter",
                            "Python Official Documentation - next() function - https://docs.python.org/3/library/functions.html#next",
                            "PEP 234 - Iterators - https://peps.python.org/pep-0234/",
                            "Python Glossary - Iterator - https://docs.python.org/3/glossary.html#term-iterator"
                        ]
                    }
                ]
            },
            {
                title: "Creating Custom Iterators",
                definitions: [
                    "A custom iterator is a user-defined class that implements the iterator protocol (__iter__ and __next__) to control how elements are generated and returned sequentially.",
                    "Custom iterators are objects that provide a __iter__() method returning self and a __next__() method that computes and returns the next item based on internal state, raising StopIteration when done.",
                    "Building your own iterator is like designing a specialized machine that produces a sequence of items according to rules you define, such as counting numbers, reading from a custom data source, or generating Fibonacci numbers."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General structure of a custom iterator class",
                                    code: `class MyIterator:
    def __init__(self, data):
        self.data = data
        self.index = 0
    
    def __iter__(self):
        return self
    
    def __next__(self):
        if self.index >= len(self.data):
            raise StopIteration
        item = self.data[self.index]
        self.index += 1
        return item`,
                                    explanations: [
                                        "__init__ initializes the iterator with the data source and sets current position.",
                                        "__iter__ returns self, indicating the object is its own iterator.",
                                        "__next__ checks if there are remaining items; if not, raises StopIteration; otherwise, returns current item and advances index.",
                                        "This class is a simple wrapper around an indexable sequence."
                                    ]
                                },
                                {
                                    description: "Separate iterable and iterator classes for reusable iteration",
                                    code: `class ReusableRange:
    def __init__(self, start, end):
        self.start = start
        self.end = end
    
    def __iter__(self):
        return RangeIterator(self.start, self.end)

class RangeIterator:
    def __init__(self, start, end):
        self.current = start
        self.end = end
    
    def __iter__(self):
        return self
    
    def __next__(self):
        if self.current >= self.end:
            raise StopIteration
        value = self.current
        self.current += 1
        return value`,
                                    explanations: [
                                        "ReusableRange is iterable: its __iter__ returns a new RangeIterator each time.",
                                        "RangeIterator is the actual iterator with state.",
                                        "This allows multiple independent iterations over the same range object.",
                                        "The same pattern is used by built-in list and range."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Custom iterator that yields squares of numbers up to a limit",
                                codeExamples: [
                                    {
                                        description: "Complete class and usage",
                                        code: `class SquareIterator:
    def __init__(self, limit):
        self.limit = limit
        self.current = 1
    
    def __iter__(self):
        return self
    
    def __next__(self):
        if self.current > self.limit:
            raise StopIteration
        square = self.current ** 2
        self.current += 1
        return square

# Using the iterator
sq_iter = SquareIterator(5)
for sq in sq_iter:
    print(sq)`,
                                        explanations: [
                                            "The iterator starts at current=1 and goes up to limit=5.",
                                            "Each __next__ returns the square of current and increments current.",
                                            "When current becomes 6, condition fails, raising StopIteration.",
                                            "The for loop prints 1, 4, 9, 16, 25."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `1
4
9
16
25`,
                                    explanations: [
                                        "First iteration: current=1, returns 1, current becomes 2.",
                                        "Second: returns 4, current=3, ... up to current=5 returns 25, current=6.",
                                        "Next call raises StopIteration, for loop ends."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates a simple custom iterator with internal state.",
                                    "It is a one-shot iterator; after exhaustion, it cannot be reused unless a new instance is created.",
                                    "The class implements both __iter__ and __next__, making it an iterator and iterable."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Implementing a custom iterator to traverse nodes of a binary tree in a specific order (in-order, pre-order).",
                            "Creating an iterator that reads and yields lines from a large log file, applying filtering on the fly.",
                            "Building a paginator iterator for API results that fetches next page lazily.",
                            "Implementing a stateful iterator for a game loop that yields events.",
                            "Creating an iterator that generates permutations or combinations on demand without storing all possibilities."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to update internal state, causing infinite loop",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class BadCounter:
    def __init__(self, max):
        self.max = max
        self.n = 0
    def __iter__(self):
        return self
    def __next__(self):
        if self.n >= self.max:
            raise StopIteration
        return self.n  # no increment!`,
                                        explanations: [
                                            "The __next__ method returns self.n but never increments it.",
                                            "If max > 0, the condition self.n >= self.max is always False (as long as n stays 0).",
                                            "Calling next repeatedly will always return 0, never raising StopIteration (unless max=0). This leads to an infinite loop."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class GoodCounter:
    def __init__(self, max):
        self.max = max
        self.n = 0
    def __iter__(self):
        return self
    def __next__(self):
        if self.n >= self.max:
            raise StopIteration
        value = self.n
        self.n += 1
        return value`,
                                        explanations: [
                                            "The value is stored, then n is incremented.",
                                            "Eventually n reaches max, and StopIteration is raised.",
                                            "The loop terminates correctly."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always ensure state is updated in __next__ to make progress toward termination.",
                                    "Test edge cases (e.g., max=0) to avoid infinite loops."
                                ]
                            },
                            {
                                description: "Raising StopIteration in __next__ but not handling it properly when using next() manually",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `it = SquareIterator(3)
print(next(it))
print(next(it))
print(next(it))
print(next(it))  # raises StopIteration uncaught`,
                                        explanations: [
                                            "The fourth next() call raises StopIteration, which is not caught.",
                                            "This results in a traceback and program termination if not handled."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `it = SquareIterator(3)
while True:
    try:
        print(next(it))
    except StopIteration:
        break`,
                                        explanations: [
                                            "Using try-except around next() catches the StopIteration.",
                                            "Alternatively, use a for loop which handles it automatically.",
                                            "This pattern is useful when you need to do something after the loop."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "StopIteration is a normal signal, not an error, but manual next() calls must be prepared to catch it.",
                                    "For simple iteration, use for loop to avoid this."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Iterator Types - https://docs.python.org/3/library/stdtypes.html#iterator-types",
                            "Python Official Documentation - Special method names (__iter__, __next__) - https://docs.python.org/3/reference/datamodel.html#object.__iter__",
                            "PEP 234 - Iterators - https://peps.python.org/pep-0234/",
                            "Real Python - Iterators and Iterables in Python - https://realpython.com/python-iterators-iterables/"
                        ]
                    }
                ]
            },
            {
                title: "Generator Functions (yield)",
                definitions: [
                    "A generator function is a function that contains the 'yield' keyword and returns a generator iterator, which can be used to produce a sequence of values lazily.",
                    "Technically, a generator function is defined like a normal function but uses 'yield' instead of 'return'. When called, it returns a generator object that implements the iterator protocol. Each call to next() on the generator resumes execution from the last yield, runs until the next yield, and returns that value. When the function exits, StopIteration is raised.",
                    "Imagine a function that can pause and give you a result, then later continue from where it left off to give another result. It's like a vending machine that can make one snack at a time and wait for you to ask for the next one, remembering its progress."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic generator function with yield",
                                    code: `def countdown(n):
    while n > 0:
        yield n
        n -= 1

# Using the generator
for num in countdown(5):
    print(num)`,
                                    explanations: [
                                        "The function contains yield, making it a generator function.",
                                        "Calling countdown(5) returns a generator object; no code runs yet.",
                                        "The for loop calls next() repeatedly; each time, the function runs from where it paused (after yield) until the next yield.",
                                        "When n becomes 0, the loop exits, function ends, and StopIteration is raised, ending the for loop."
                                    ]
                                },
                                {
                                    description: "Using yield from to delegate",
                                    code: `def chain_generators(*iterables):
    for it in iterables:
        yield from it

# Usage
for x in chain_generators([1,2,3], (4,5), 'abc'):
    print(x)`,
                                    explanations: [
                                        "'yield from it' yields all items from the iterable 'it' one by one.",
                                        "This simplifies writing a generator that flattens multiple iterables.",
                                        "Equivalent to: for item in it: yield item"
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Generator for Fibonacci sequence",
                                codeExamples: [
                                    {
                                        description: "Infinite Fibonacci generator",
                                        code: `def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

# Print first 10 Fibonacci numbers
fib = fibonacci()
for _ in range(10):
    print(next(fib))`,
                                        explanations: [
                                            "The generator yields a, then updates a and b.",
                                            "It runs infinitely; the for loop limits to 10 iterations using range(10).",
                                            "Each next() call resumes from where it left off, yields next Fibonacci number.",
                                            "No StopIteration because while True never ends."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `0
1
1
2
3
5
8
13
21
34`,
                                    explanations: [
                                        "First call yields 0, then a=1,b=1.",
                                        "Second yields 1, then a=1,b=2.",
                                        "Continues correctly; the sequence is standard Fibonacci."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates infinite generators and lazy evaluation.",
                                    "The generator never raises StopIteration, so the loop must be controlled externally.",
                                    "Memory usage is constant; only two variables stored."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Reading a huge CSV file line by line and yielding processed rows to avoid loading entire file.",
                            "Generating prime numbers on demand for a mathematical application.",
                            "Streaming data from a database cursor in chunks to reduce memory footprint.",
                            "Implementing a pipeline of data transformations where each step is a generator (e.g., map, filter).",
                            "Creating a simple coroutine for cooperative multitasking (though asyncio is preferred)."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Trying to reuse an exhausted generator",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `gen = countdown(3)
print(list(gen))  # [3,2,1]
print(list(gen))  # [] - generator is exhausted`,
                                        explanations: [
                                            "The first list() consumes all items from the generator.",
                                            "The second call to list() on the same generator yields nothing because the generator is already exhausted.",
                                            "This is a common mistake when assuming generators are re-iterable."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `# Create a new generator each time
print(list(countdown(3)))  # [3,2,1]
print(list(countdown(3)))  # [3,2,1]`,
                                        explanations: [
                                            "Calling the generator function again creates a fresh generator.",
                                            "Each list() consumes a separate generator.",
                                            "Alternatively, store the generator function and call it when needed."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Generators are one-shot iterators.",
                                    "To iterate multiple times, create a new generator each time or convert to a list if the data fits in memory."
                                ]
                            },
                            {
                                description: "Forgetting to use yield, causing function to return None or value immediately",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def not_a_generator(n):
    result = []
    for i in range(n):
        result.append(i)
    return result  # no yield, regular function

# Trying to use as generator
for x in not_a_generator(5):  # works, but returns list, not lazy
    print(x)`,
                                        explanations: [
                                            "The function returns a list, not a generator.",
                                            "It works in a for loop because list is iterable, but it builds the entire list in memory, defeating the purpose of lazy generation.",
                                            "Not an error but a misunderstanding; if expecting a generator, it's wrong."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def generator(n):
    for i in range(n):
        yield i

# Now it's a generator
for x in generator(5):
    print(x)`,
                                        explanations: [
                                            "Using yield makes it a generator function.",
                                            "When called, it returns a generator object, not a list.",
                                            "Items are produced lazily."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Check that the function contains yield at least once.",
                                    "If there is no yield, it's a regular function returning whatever is returned."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Generator Types - https://docs.python.org/3/library/stdtypes.html#generator-types",
                            "Python Official Documentation - Yield expressions - https://docs.python.org/3/reference/expressions.html#yieldexpr",
                            "PEP 255 - Simple Generators - https://peps.python.org/pep-0255/",
                            "PEP 342 - Coroutines via Enhanced Generators - https://peps.python.org/pep-0342/",
                            "Python Official Documentation - yield from - https://docs.python.org/3/whatsnew/3.3.html#pep-380"
                        ]
                    }
                ]
            },
            {
                title: "Generator Expressions",
                definitions: [
                    "A generator expression is a compact way to create a generator iterator without defining a function, using a syntax similar to list comprehensions but with parentheses instead of brackets.",
                    "Syntactically, a generator expression is an expression of the form (expression for item in iterable if condition). It returns a generator object that yields items one by one, applying the expression and optional condition lazily.",
                    "Think of a generator expression as a 'lazy list comprehension'. Instead of building the whole list at once, it creates a recipe that produces one item at a time when you ask for it, saving memory."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic generator expression",
                                    code: `gen = (x**2 for x in range(5))
print(gen)  # <generator object <genexpr> at ...>
for val in gen:
    print(val)`,
                                    explanations: [
                                        "The parentheses indicate a generator expression, not a tuple.",
                                        "It creates a generator object; no values are computed yet.",
                                        "The for loop consumes the generator, computing squares on demand.",
                                        "After the loop, gen is exhausted."
                                    ]
                                },
                                {
                                    description: "Using generator expression as function argument",
                                    code: `total = sum(x**2 for x in range(5))
print(total)`,
                                    explanations: [
                                        "The generator expression is passed directly to sum().",
                                        "The outer parentheses of the function call allow omitting extra parentheses.",
                                        "sum() consumes the generator, adding up squares: 0+1+4+9+16=30."
                                    ]
                                },
                                {
                                    description: "Generator expression with condition",
                                    code: `even_squares = (x*x for x in range(10) if x % 2 == 0)
print(list(even_squares))  # [0,4,16,36,64]`,
                                    explanations: [
                                        "Only even x values are considered.",
                                        "The condition is evaluated lazily as each item is produced.",
                                        "list() consumes the generator to create a list."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Combining map and filter with generator expression",
                                codeExamples: [
                                    {
                                        description: "Compute sum of squares of odd numbers from 1 to 10",
                                        code: `result = sum(x*x for x in range(1,11) if x % 2 != 0)
print(result)`,
                                        explanations: [
                                            "The generator expression yields squares of only odd numbers: 1,9,25,49,81.",
                                            "sum() adds them: 1+9+25+49+81 = 165.",
                                            "No intermediate list is created, saving memory."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `165`,
                                    explanations: [
                                        "Odd numbers: 1,3,5,7,9; squares: 1,9,25,49,81; sum = 165."
                                    ]
                                },
                                explanations: [
                                    "This shows a compact way to combine mapping and filtering.",
                                    "Equivalent to sum(map(lambda x: x*x, filter(lambda x: x%2!=0, range(1,11)))) but more readable."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Computing aggregate statistics (sum, average) on a filtered subset of a large dataset without loading all data.",
                            "Generating a stream of formatted strings from a list of objects for writing to a file.",
                            "Passing a generator expression to functions like any() or all() to check conditions efficiently.",
                            "Creating an iterator for a pipeline of transformations, e.g., (process(item) for item in data if valid(item)).",
                            "Lazily reading and parsing lines from a file: (parse(line) for line in open('file.txt') if line.strip())."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using a generator expression where a list is expected (e.g., indexing)",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `gen = (x for x in range(5))
print(gen[2])  # TypeError: 'generator' object is not subscriptable`,
                                        explanations: [
                                            "Generator objects do not support indexing.",
                                            "You can only access elements sequentially via next() or iteration."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `gen = (x for x in range(5))
# Convert to list if indexing needed
lst = list(gen)
print(lst[2])  # 2
# Or use itertools.islice for lazy indexing
from itertools import islice
print(next(islice(gen, 2, None)))  # 2 (but note gen is already consumed)`,
                                        explanations: [
                                            "If you need indexing, convert to a list (may lose laziness).",
                                            "islice can skip items but still consumes the generator up to that point.",
                                            "Better to use a list comprehension if indexing is required from the start."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Generators are iterators, not sequences.",
                                    "They do not support random access."
                                ]
                            },
                            {
                                description: "Reusing an exhausted generator expression",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `gen = (x for x in range(3))
print(list(gen))  # [0,1,2]
print(list(gen))  # []`,
                                        explanations: [
                                            "The first list() consumes the generator.",
                                            "The second call yields nothing because the generator is exhausted.",
                                            "This is a common pitfall when passing generator expressions to functions that may try to iterate multiple times."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `# Create a new generator expression each time
print(list(x for x in range(3)))  # [0,1,2]
print(list(x for x in range(3)))  # [0,1,2]`,
                                        explanations: [
                                            "Each expression creates a new generator.",
                                            "Alternatively, convert to a list once and reuse the list."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Generator expressions are one-shot.",
                                    "If multiple passes are needed, store in a list or recreate."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Expressions (Generator expressions) - https://docs.python.org/3/reference/expressions.html#generator-expressions",
                            "Python Official Documentation - Generator Types - https://docs.python.org/3/library/stdtypes.html#generator-types",
                            "PEP 289 - Generator Expressions - https://peps.python.org/pep-0289/",
                            "Real Python - Generator Expressions in Python - https://realpython.com/introduction-to-python-generators/"
                        ]
                    }
                ]
            },
            {
                title: "Infinite Iterators and Lazy Evaluation",
                definitions: [
                    "Infinite iterators are iterators that can produce an unbounded number of elements, never raising StopIteration under normal conditions. Lazy evaluation means that elements are computed only when requested.",
                    "Technically, infinite iterators are implemented using generator functions with an infinite loop or custom __next__ that never terminates. They rely on the lazy nature of iterators to produce elements on demand without precomputing an infinite sequence.",
                    "Imagine a fountain that never runs out of water. You can keep filling your cup forever, but the fountain only produces water when you open the tap. Similarly, an infinite iterator generates the next value only when you ask for it."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Using itertools.count() as infinite counter",
                                    code: `import itertools
counter = itertools.count(start=10, step=2)
for i in range(5):
    print(next(counter))`,
                                    explanations: [
                                        "itertools.count yields an infinite arithmetic progression: 10,12,14,...",
                                        "The for loop with range(5) limits to 5 items.",
                                        "After the loop, counter can still yield more values."
                                    ]
                                },
                                {
                                    description: "Custom infinite generator using while True",
                                    code: `def natural_numbers():
    n = 0
    while True:
        yield n
        n += 1

# Take first 5 natural numbers
for i, val in enumerate(natural_numbers()):
    if i == 5:
        break
    print(val)`,
                                    explanations: [
                                        "The generator never exits; it yields 0,1,2,... forever.",
                                        "enumerate provides an index; we break after 5 items.",
                                        "This is a basic infinite iterator."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Generating an infinite Fibonacci sequence using itertools.islice",
                                codeExamples: [
                                    {
                                        description: "Take first 10 Fibonacci numbers",
                                        code: `import itertools

def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

first_10 = list(itertools.islice(fibonacci(), 10))
print(first_10)`,
                                        explanations: [
                                            "fibonacci() is an infinite generator.",
                                            "islice(fibonacci(), 10) returns an iterator that yields at most 10 items from the infinite generator.",
                                            "list() collects those 10 items into a list.",
                                            "No infinite loop because islice stops after 10."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]`,
                                    explanations: [
                                        "islice stops after 10 yields.",
                                        "The list contains the first 10 Fibonacci numbers."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates safe consumption of infinite iterators.",
                                    "islice is essential for taking a finite prefix."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Simulating an endless stream of stock prices for testing trading algorithms.",
                            "Generating unique IDs using a counter that never resets.",
                            "Creating a cycle of tasks for a round-robin scheduler using itertools.cycle.",
                            "Producing an infinite sequence of random numbers with a seed for Monte Carlo simulations.",
                            "Streaming data from a live sensor that never stops, processing chunks lazily."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using list() on an infinite iterator without a limit",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import itertools
counter = itertools.count()
lst = list(counter)  # hangs forever`,
                                        explanations: [
                                            "list() tries to consume the entire iterator, but count() never ends.",
                                            "The program will run indefinitely, consuming memory (though each item is small, the list grows unbounded).",
                                            "This will likely cause a MemoryError or hang."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `import itertools
counter = itertools.count()
lst = list(itertools.islice(counter, 100))  # first 100 items`,
                                        explanations: [
                                            "islice limits to 100 items.",
                                            "list() then terminates.",
                                            "Always bound infinite iterators before materializing."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Never pass an infinite iterator to functions that expect finite iterables without limiting.",
                                    "Use islice, takewhile, or manual break."
                                ]
                            },
                            {
                                description: "Forgetting to update state in custom infinite generator, causing same value forever",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def bad_infinite():
    x = 0
    while True:
        yield x
        # missing x += 1`,
                                        explanations: [
                                            "The generator yields 0 every time because x never changes.",
                                            "Calling next repeatedly returns 0 infinitely.",
                                            "The iterator is infinite but useless."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def good_infinite():
    x = 0
    while True:
        yield x
        x += 1`,
                                        explanations: [
                                            "Each iteration increments x, producing 0,1,2,...",
                                            "State is correctly updated."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Infinite generators must make progress; otherwise they produce a constant stream.",
                                    "Check that state variables are updated each cycle."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - itertools - https://docs.python.org/3/library/itertools.html",
                            "Python Official Documentation - Lazy evaluation (Glossary) - https://docs.python.org/3/glossary.html#term-lazy-evaluation",
                            "Real Python - Infinite Iterators in Python - https://realpython.com/python-itertools/",
                            "PEP 3142 - Add a list comprehension to generator expression - not relevant; use PEP 289? Better: PEP 255 - Simple Generators"
                        ]
                    }
                ]
            }
        ]
    }
]