import { type Components } from "../../../../components/Documentation"

export const PythonGenerators: Components[] = [
    {
        title: "Python Generators",
        definitions: [
            "A generator is a special type of iterator that produces a sequence of values lazily, using a function with the yield keyword or a generator expression.",
            "In Python, a generator is an object that implements the iterator protocol (__iter__ and __next__) automatically when defined via a generator function or generator expression. Generator functions use yield to pause and resume execution, maintaining local state between yields. Generator expressions provide a concise syntax for creating generators without a function.",
            "Think of a generator as a function that can pause and give you a value, then continue later from where it stopped. It's like a bookmark in a book: you read one page (get one value), then put the bookmark in and come back later to read the next page."
        ],
        lists: [
            {
                title: "Generator Functions: The yield Keyword",
                definitions: [
                    "A generator function is a function defined with def that contains at least one yield statement. It returns a generator object when called, which can be iterated over to produce values.",
                    "Technically, a generator function is a function that uses yield instead of return. When called, it does not execute its body immediately; instead, it returns a generator iterator. Each call to next() on the generator resumes execution from the last yield, runs until the next yield, and returns that yielded value. When the function exits, StopIteration is raised automatically.",
                    "Imagine a vending machine that prepares one snack at a time. You press the button (call next()), it gives you a snack (yields a value), and then it waits for you to press again. The machine remembers its internal state between presses."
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
                                    description: "Multiple yield statements in one generator",
                                    code: `def simple_gen():
    yield 1
    yield 2
    yield 3

gen = simple_gen()
print(next(gen))  # 1
print(next(gen))  # 2
print(next(gen))  # 3`,
                                    explanations: [
                                        "Each yield statement pauses and returns a value.",
                                        "Calling next() each time resumes until the next yield.",
                                        "After the last yield, the function ends and StopIteration is raised on the next call."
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
                            },
                            {
                                description: "Reading lines from a large file lazily",
                                codeExamples: [
                                    {
                                        description: "Generator that yields lines one by one",
                                        code: `def read_large_file(file_path):
    with open(file_path, 'r') as file:
        for line in file:
            yield line.strip()

# Example usage (assuming a file 'data.txt' exists)
# for line in read_large_file('data.txt'):
#     print(line)`,
                                        explanations: [
                                            "The generator opens the file and iterates over it line by line.",
                                            "It yields each stripped line, so only one line is in memory at a time.",
                                            "The with statement ensures the file is closed when the generator is exhausted.",
                                            "This is memory-efficient for huge files."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `# (depends on file contents)`,
                                    explanations: [
                                        "Output would be each line of the file, stripped of whitespace.",
                                        "This example is commented because it requires a file; it demonstrates the pattern."
                                    ]
                                },
                                explanations: [
                                    "Using a generator with file I/O is a common pattern to avoid loading entire files.",
                                    "The generator acts as a lazy reader."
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
                            "Real Python - Introduction to Python Generators - https://realpython.com/introduction-to-python-generators/"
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
                title: "Advanced Generator Methods: send, throw, close",
                definitions: [
                    "Generators support three additional methods beyond next(): send(value), throw(exception), and close(), which allow bidirectional communication and controlled termination.",
                    "Technically, send(value) resumes the generator and passes a value that becomes the result of the yield expression where the generator is paused. throw(exception) raises an exception at the point of the last yield. close() terminates the generator by raising GeneratorExit at the yield point; if the generator catches GeneratorExit and yields again, a RuntimeError is raised.",
                    "These methods turn a generator into a simple coroutine. You can not only get values out but also send values in, throw errors in, and tell it to stop. It's like a two-way radio instead of a one-way broadcast."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic send() usage",
                                    code: `def echo():
    while True:
        received = yield
        print(f"Received: {received}")

g = echo()
next(g)          # prime the generator (or g.send(None))
g.send("Hello")  # prints "Received: Hello"
g.send("World")  # prints "Received: World"
g.close()        # terminate`,
                                    explanations: [
                                        "The generator yields without a value; the yield expression evaluates to the value sent via send().",
                                        "Priming with next() (or send(None)) advances to the first yield.",
                                        "Each send(value) resumes execution, assigns value to received, prints it, and loops back to yield.",
                                        "close() stops the generator."
                                    ]
                                },
                                {
                                    description: "Using throw() to inject exception",
                                    code: `def controlled():
    try:
        while True:
            x = yield
            print(f"Got {x}")
    except ValueError:
        print("ValueError caught, closing")

g = controlled()
next(g)
g.send(10)
g.throw(ValueError)  # triggers exception at yield`,
                                    explanations: [
                                        "The generator catches ValueError in its except block and then exits.",
                                        "The throw() method raises the specified exception at the point of the last yield.",
                                        "The generator handles it and terminates gracefully."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "A simple coroutine that accumulates values sent to it",
                                codeExamples: [
                                    {
                                        description: "Accumulator coroutine",
                                        code: `def accumulator():
    total = 0
    while True:
        value = yield total
        if value is None:
            break
        total += value

acc = accumulator()
print(next(acc))        # 0 (initial total)
print(acc.send(10))     # 10
print(acc.send(20))     # 30
acc.close()             # stops the generator`,
                                        explanations: [
                                            "The first next() primes the generator and yields total=0.",
                                            "send(10) resumes, assigns 10 to value, adds to total, loops, yields new total=10.",
                                            "send(20) yields total=30.",
                                            "close() terminates; it raises GeneratorExit, which the generator does not catch, so it exits."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `0
10
30`,
                                    explanations: [
                                        "Initial total 0 printed from next().",
                                        "After sending 10, total becomes 10 and yielded.",
                                        "After sending 20, total becomes 30 and yielded."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates stateful bidirectional communication.",
                                    "The generator maintains state (total) across calls and accepts input."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Implementing a parser that receives tokens or characters one by one via send().",
                            "Creating a state machine for a network protocol where each yield returns a response and waits for the next request.",
                            "Using throw() to signal an error condition to a long-running generator for cleanup.",
                            "Building a simple cooperative scheduler where tasks yield control and send results.",
                            "Managing resources with close() to ensure file handles or locks are released."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Calling send() with non-None value on unprimed generator",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def gen():
    x = yield
    print(x)

g = gen()
g.send(5)  # TypeError: can't send non-None value to a just-started generator`,
                                        explanations: [
                                            "The generator has not been advanced to the first yield.",
                                            "Before sending a non-None value, you must prime the generator with next() or send(None).",
                                            "This raises TypeError."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def gen():
    x = yield
    print(x)

g = gen()
next(g)     # prime
g.send(5)   # prints 5`,
                                        explanations: [
                                            "next(g) advances to the yield, ready to receive a value.",
                                            "send(5) then resumes and assigns 5 to x, printing it."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always prime a generator before sending non-None values.",
                                    "Use next(g) or g.send(None) as the first call."
                                ]
                            },
                            {
                                description: "Yielding after close() or GeneratorExit",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def bad_gen():
    try:
        yield 1
    except GeneratorExit:
        yield 2  # RuntimeError: generator ignored GeneratorExit

g = bad_gen()
next(g)
g.close()  # triggers GeneratorExit, generator yields again -> RuntimeError`,
                                        explanations: [
                                            "When close() is called, GeneratorExit is raised inside the generator.",
                                            "If the generator catches it and yields another value, Python raises RuntimeError because the generator should terminate.",
                                            "The correct behavior is to clean up and return (not yield)."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def good_gen():
    try:
        yield 1
    except GeneratorExit:
        # clean up and exit
        print("Cleaning up")
        # no yield here

g = good_gen()
next(g)
g.close()  # prints "Cleaning up" and exits normally`,
                                        explanations: [
                                            "The generator catches GeneratorExit, performs cleanup (print), and then exits.",
                                            "No yield after cleanup, so no RuntimeError.",
                                            "close() completes without error."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Do not yield after catching GeneratorExit; just clean up and return.",
                                    "If you must yield after close(), you'll get a RuntimeError."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - Generator-iterator methods - https://docs.python.org/3/reference/expressions.html#generator-iterator-methods",
                            "Python Official Documentation - GeneratorExit exception - https://docs.python.org/3/library/exceptions.html#GeneratorExit",
                            "PEP 342 - Coroutines via Enhanced Generators - https://peps.python.org/pep-0342/",
                            "Real Python - Advanced Generators - https://realpython.com/introduction-to-python-generators/#advanced-generator-methods"
                        ]
                    }
                ]
            },
            {
                title: "Generator Delegation: yield from",
                definitions: [
                    "'yield from' is a syntax that allows a generator to delegate part of its operations to another iterable, simplifying the process of yielding all values from a sub-iterator.",
                    "Technically, 'yield from <iterable>' is an expression that iterates over the given iterable and yields each of its values. It also establishes a bidirectional channel with the sub-generator, forwarding send(), throw(), and close() calls. This enables elegant composition of generators.",
                    "Think of 'yield from' as a way to say 'please yield everything from that other generator for me, and handle all the back-and-forth communication automatically.' It's like forwarding a phone call."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic yield from with a list",
                                    code: `def gen():
    yield from [1, 2, 3]
    yield from (4, 5)
    yield from "abc"

for x in gen():
    print(x)`,
                                    explanations: [
                                        "Each yield from iterates over the given iterable and yields its items one by one.",
                                        "The output will be 1,2,3,4,5,a,b,c.",
                                        "This is equivalent to writing nested for loops and yielding."
                                    ]
                                },
                                {
                                    description: "yield from with a sub-generator returning a value",
                                    code: `def sub_gen():
    yield 1
    yield 2
    return "Done"

def main_gen():
    result = yield from sub_gen()
    print(f"Sub-generator returned: {result}")

g = main_gen()
print(next(g))  # 1
print(next(g))  # 2
# next(g) would trigger the print and StopIteration`,
                                    explanations: [
                                        "sub_gen yields 1 and 2, then returns 'Done'.",
                                        "yield from sub_gen() yields those values and captures the return value in result.",
                                        "After sub_gen completes, main_gen continues, prints the result, and then ends.",
                                        "The third next() call would raise StopIteration after printing."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Flattening nested lists using yield from",
                                codeExamples: [
                                    {
                                        description: "Recursive flatten generator",
                                        code: `def flatten(nested):
    for item in nested:
        if isinstance(item, list):
            yield from flatten(item)  # delegate to recursive flatten
        else:
            yield item

nested_list = [1, [2, [3, 4], 5], 6]
print(list(flatten(nested_list)))`,
                                        explanations: [
                                            "The flatten function iterates over each item.",
                                            "If an item is a list, it uses yield from flatten(item) to recursively yield all elements from that sublist.",
                                            "If it's not a list, it yields the item directly.",
                                            "This elegantly flattens arbitrarily nested lists."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `[1, 2, 3, 4, 5, 6]`,
                                    explanations: [
                                        "All elements are yielded in order, with nesting removed.",
                                        "The recursion handles any depth."
                                    ]
                                },
                                explanations: [
                                    "yield from is perfect for recursive generators.",
                                    "It avoids manual nested loops and makes code cleaner."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Flattening nested data structures (e.g., JSON arrays) recursively.",
                            "Implementing tree traversal algorithms (pre-order, in-order, post-order) using generators.",
                            "Chaining multiple generators together into a pipeline where each stage yields from the previous one.",
                            "Creating a multi-level parser that delegates to sub-parsers.",
                            "Wrapping a blocking I/O operation in a generator that yields from an async iterator (in older asyncio patterns)."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting that yield from pauses until sub-iterable is exhausted",
                                codeExamples: [
                                    {
                                        description: "Incorrect assumption: expecting code after yield from to run interleaved",
                                        code: `def wrong():
    yield from range(3)
    print("After")  # This won't run until all 0,1,2 are yielded

g = wrong()
print(next(g))  # 0
print(next(g))  # 1
print(next(g))  # 2
# The print("After") happens only after the third next()? Actually after the third next() the generator resumes after yield from and prints then ends.
# But if you expected print after each yield, that's wrong.`,
                                        explanations: [
                                            "The delegating generator is suspended at yield from until the sub-iterable is fully consumed.",
                                            "Code after yield from executes only after the sub-iterable is exhausted.",
                                            "This is a common misunderstanding of control flow."
                                        ]
                                    },
                                    {
                                        description: "Correct understanding",
                                        code: `def correct():
    for i in range(3):
        yield i
        print(f"After yielding {i}")

g = correct()
print(next(g))  # 0
# The print inside loop occurs before next yield, but after yield returns.
# Actually the print after yield in the loop will execute when next() is called again.`,
                                        explanations: [
                                            "If you need code to run after each yield, put it inside the loop after the yield statement, not after yield from.",
                                            "yield from is for delegation, not for interleaving."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "yield from blocks until the sub-iterable is done.",
                                    "If you need per-item logic, use a manual loop or put logic inside the sub-generator."
                                ]
                            },
                            {
                                description: "Using yield from outside a generator function",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def not_generator():
    yield from [1,2,3]  # SyntaxError: 'yield' outside function`,
                                        explanations: [
                                            "yield from is only allowed inside a generator function (a function containing yield).",
                                            "If the function does not contain any yield, it's a regular function and yield from is a syntax error."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def generator():
    yield from [1,2,3]

g = generator()
print(list(g))  # [1,2,3]`,
                                        explanations: [
                                            "The function contains yield from, which makes it a generator function.",
                                            "It is valid and returns a generator."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Ensure the function containing yield from is a generator function (has at least one yield).",
                                    "Otherwise, you'll get a SyntaxError."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python Official Documentation - yield from - https://docs.python.org/3/whatsnew/3.3.html#pep-380",
                            "PEP 380 - Syntax for Delegating to a Subgenerator - https://peps.python.org/pep-0380/",
                            "Python Official Documentation - Yield expressions - https://docs.python.org/3/reference/expressions.html#yieldexpr",
                            "Real Python - How to Use Generators and yield in Python - https://realpython.com/introduction-to-python-generators/"
                        ]
                    }
                ]
            },
            {
                title: "Lazy Evaluation and Infinite Generators",
                definitions: [
                    "Lazy evaluation means delaying computation until the result is actually needed. Infinite generators are generators that can produce an unbounded number of elements, never raising StopIteration under normal conditions.",
                    "Technically, generators are inherently lazy because they compute values on demand via next(). Infinite generators use an infinite loop (e.g., while True) and yield values indefinitely. They rely on the caller to stop iteration, typically using itertools.islice or a break condition.",
                    "A lazy generator is like a recipe that tells you how to make the next item but doesn't prepare it until you ask. An infinite generator is like a fountain that never runs out of water; you can keep filling your cup forever, but it only produces water when you open the tap."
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
                            "PEP 255 - Simple Generators - https://peps.python.org/pep-0255/"
                        ]
                    }
                ]
            }
        ]
    }
]