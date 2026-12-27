import { type Components } from "../../../../components/Documentation"

export const PythonErrors: Components[] = [
    {
        title: "Python Errors",
        definitions: [
            "Python errors are events that disrupt the normal flow of a program, indicating that something went wrong during execution. They can be syntax errors, which prevent the program from running, or exceptions, which occur during runtime and can be handled programmatically.",
            "Technically, Python errors are represented as objects that are instances of classes derived from BaseException. Syntax errors are detected by the parser before execution and raise SyntaxError, while exceptions are raised during execution when an operation cannot be completed. Exceptions can be caught and handled using try/except blocks, or allowed to propagate up the call stack, terminating the program if unhandled.",
            "Imagine you're following a recipe to bake a cake. If you misspelled an ingredient, that's like a syntax error—you can't even start. If you try to use a cup that's missing, that's like an exception—something goes wrong during the process, but you can handle it (e.g., use a different cup) and continue."
        ],
    },
    {
        title: "Exception Basics",
        definitions: [
            "An exception is an event that occurs during the execution of a program that disrupts the normal flow of instructions, typically indicating an error or unexpected condition.",
            "Technically, an exception is an object instantiated from a class derived from BaseException. When an error occurs, the interpreter raises the exception by creating an instance and propagating it up the call stack. If not caught, the program terminates and prints a traceback. Exceptions can be caught using try/except blocks.",
            "Think of an exception as a red flag that something went wrong while your program is running. For example, trying to divide by zero or access a list index that doesn't exist. Python raises a specific type of red flag, and you can decide to catch it and handle the problem, or let it stop the program."
        ],
        lists: [
            {
                title: "What is an Exception?",
                definitions: [
                    "An exception is a signal that an error or exceptional condition has occurred during program execution, which can be caught and handled.",
                    "Technically, exceptions are objects of classes derived from BaseException. When raised, they interrupt the current flow and are passed to the nearest enclosing except clause that matches the exception type. If no handler is found, the interpreter prints a traceback and exits.",
                    "An exception is like a special message that says 'something bad happened here'. You can write code to listen for these messages and decide what to do, like showing an error to the user or trying a different approach."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic example of an exception being raised and caught",
                            code: `try:
    result = 10 / 0  # This will raise ZeroDivisionError
except ZeroDivisionError:
    print("Cannot divide by zero!")`,
                            explanations: [
                                "The try block contains code that might raise an exception.",
                                "The division 10 / 0 raises ZeroDivisionError.",
                                "The except clause catches that specific exception and handles it by printing a message.",
                                "If no exception occurred, the except block would be skipped."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Common built-in exceptions and their triggers",
                        codeExamples: [
                            {
                                description: "Demonstrating various exceptions",
                                code: `# IndexError
lst = [1, 2, 3]
try:
    print(lst[5])
except IndexError as e:
    print(f"IndexError: {e}")

# KeyError
d = {"a": 1}
try:
    print(d["b"])
except KeyError as e:
    print(f"KeyError: {e}")

# TypeError
try:
    result = "3" + 5
except TypeError as e:
    print(f"TypeError: {e}")

# ValueError
try:
    num = int("abc")
except ValueError as e:
    print(f"ValueError: {e}")`,
                                explanations: [
                                    "Each try/except block demonstrates a different exception type.",
                                    "IndexError occurs when accessing a list with an out-of-range index.",
                                    "KeyError occurs when accessing a missing dictionary key.",
                                    "TypeError occurs when performing an unsupported operation between types.",
                                    "ValueError occurs when a function receives an argument of correct type but inappropriate value."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `IndexError: list index out of range
KeyError: 'b'
TypeError: can only concatenate str (not "int") to str
ValueError: invalid literal for int() with base 10: 'abc'`,
                            explanations: [
                                "Each exception is caught and its message is printed.",
                                "The program continues after each except block because each is in its own try block.",
                                "The messages are descriptive of the error."
                            ]
                        },
                        explanations: [
                            "These examples illustrate how different errors produce different exception types.",
                            "Knowing the exception type helps in handling specific errors appropriately.",
                            "The except clause can capture the exception object for more information."
                        ]
                    }
                ],
                commonCases: [
                    "Handling user input validation errors (ValueError).",
                    "Dealing with missing dictionary keys (KeyError) or list indices (IndexError).",
                    "Managing type mismatches (TypeError) in polymorphic functions.",
                    "Converting strings to numbers and handling invalid input (ValueError)."
                ]
            },
            {
                title: "Exception vs Syntax Error",
                definitions: [
                    "Syntax errors are mistakes in the code's structure that prevent the program from being parsed and run. Exceptions are errors that occur during execution, even when the syntax is correct.",
                    "Technically, syntax errors are detected by the parser before any code is executed and raise SyntaxError. Exceptions are raised at runtime when an operation cannot be completed, and they can be caught and handled. SyntaxError is a subclass of Exception, but it is special because it is raised during parsing, not execution.",
                    "A syntax error is like a grammatical mistake in a sentence—you can't even understand it. An exception is like a logical problem while reading a story—you understand the words, but something doesn't make sense, and you can decide how to react."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Syntax error example",
                            code: `# Missing colon at end of if statement
if True
    print("Hello")`,
                            explanations: [
                                "The parser encounters an error because the colon is missing.",
                                "This raises SyntaxError, and the program does not run at all.",
                                "The error message points to the exact location."
                            ]
                        },
                        {
                            description: "Runtime exception example",
                            code: `# Correct syntax but division by zero at runtime
result = 10 / 0`,
                            explanations: [
                                "The code parses fine, but when executed, ZeroDivisionError is raised.",
                                "This is an exception, not a syntax error.",
                                "It can be caught with try/except if desired."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Catching SyntaxError in eval",
                        codeExamples: [
                            {
                                description: "Using eval to catch syntax errors at runtime",
                                code: `try:
    code = "if True print('Hello')"  # Invalid syntax
    exec(code)
except SyntaxError as e:
    print(f"Caught SyntaxError: {e}")`,
                                explanations: [
                                    "Although syntax errors normally cannot be caught, eval/exec allow compiling strings at runtime, where SyntaxError can be caught.",
                                    "The exec function compiles and runs the string, raising SyntaxError if invalid.",
                                    "The except catches it and prints the error.",
                                    "This is a special case, not typical for normal code."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Caught SyntaxError: invalid syntax`,
                            explanations: [
                                "The invalid code string causes SyntaxError during exec.",
                                "The except clause catches it because it's raised at runtime within the try block.",
                                "This demonstrates that SyntaxError is technically catchable in dynamic execution contexts."
                            ]
                        },
                        explanations: [
                            "Normally, syntax errors in the main script are caught by the interpreter before any try block can execute.",
                            "Using eval/exec is a niche scenario; not recommended for general error handling.",
                            "Understanding the difference helps in debugging and code design."
                        ]
                    }
                ],
                commonCases: [
                    "Debugging code with incorrect indentation or missing colons (syntax errors).",
                    "Handling runtime errors like file not found or network issues (exceptions).",
                    "Using eval/exec for dynamic code and catching SyntaxError."
                ]
            },
            {
                title: "Built-in Exception Hierarchy",
                definitions: [
                    "The built-in exception hierarchy is a tree of exception classes with BaseException as the root, organized to allow catching broad categories or specific errors.",
                    "Technically, all exceptions derive from BaseException. The main branch is Exception, from which most user-defined and built-in exceptions inherit. SystemExit, KeyboardInterrupt, and GeneratorExit also derive directly from BaseException but are not subclasses of Exception, so they are not caught by a bare except: clause (which catches Exception). Common subclasses include ArithmeticError, LookupError, OSError, etc.",
                    "Python has a family tree of error types. At the top is BaseException, and under it are categories like Exception (for most errors), SystemExit, and KeyboardInterrupt. Under Exception, there are more specific errors like ValueError, TypeError, and ZeroDivisionError. You can catch a whole branch (like ArithmeticError) or a specific leaf (like ZeroDivisionError)."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Showing hierarchy with isinstance",
                            code: `print(issubclass(ZeroDivisionError, ArithmeticError))  # True
print(issubclass(ZeroDivisionError, Exception))        # True
print(issubclass(SystemExit, Exception))               # False
print(issubclass(SystemExit, BaseException))           # True`,
                            explanations: [
                                "ZeroDivisionError is a subclass of ArithmeticError, which is a subclass of Exception.",
                                "SystemExit is not a subclass of Exception, but it is a subclass of BaseException.",
                                "This hierarchy affects what is caught by except Exception vs except BaseException.",
                                "Bare except: catches only Exception subclasses, not SystemExit or KeyboardInterrupt."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Catching a broad category of exceptions",
                        codeExamples: [
                            {
                                description: "Handling any arithmetic error",
                                code: `try:
    # Could be ZeroDivisionError, OverflowError, or FloatingPointError
    result = 10 / 0
except ArithmeticError as e:
    print(f"Arithmetic error: {e}")`,
                                explanations: [
                                    "ArithmeticError is a base for ZeroDivisionError, OverflowError, FloatingPointError.",
                                    "Catching ArithmeticError handles all arithmetic-related exceptions.",
                                    "This allows a single handler for related errors.",
                                    "The specific exception type is still available as e."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Arithmetic error: division by zero`,
                            explanations: [
                                "The ZeroDivisionError is caught by the ArithmeticError handler.",
                                "The message is printed from the exception object.",
                                "If a different arithmetic error occurred, it would also be caught."
                            ]
                        },
                        explanations: [
                            "Understanding the hierarchy helps write concise error handlers.",
                            "It's a trade-off between specificity and convenience.",
                            "Use specific exceptions when different actions are needed; use broad ones for uniform handling."
                        ]
                    }
                ],
                commonCases: [
                    "Catching OSError to handle file I/O and network errors collectively.",
                    "Catching LookupError to handle both KeyError and IndexError.",
                    "Designing custom exception hierarchies for application-specific errors.",
                    "Ensuring that except Exception does not accidentally catch SystemExit or KeyboardInterrupt."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Catching too broad an exception and hiding bugs",
                        codeExamples: [
                            {
                                description: "Incorrect: bare except or except Exception without logging",
                                code: `try:
    value = int(input("Enter a number: "))
    result = 10 / value
except:
    print("Something went wrong")  # Hides the actual error`,
                                explanations: [
                                    "The bare except catches all exceptions, including KeyboardInterrupt and SystemExit.",
                                    "It hides the specific error type and traceback, making debugging difficult.",
                                    "It may also catch programming errors like NameError that should be fixed."
                                ]
                            },
                            {
                                description: "Corrected: catch specific exceptions and log",
                                code: `try:
    value = int(input("Enter a number: "))
    result = 10 / value
except ValueError:
    print("Invalid input, please enter a number.")
except ZeroDivisionError:
    print("Cannot divide by zero.")
except Exception as e:
    print(f"Unexpected error: {e}")
    raise  # Re-raise to not hide the error`,
                                explanations: [
                                    "Separate handlers for expected errors (ValueError, ZeroDivisionError).",
                                    "A generic Exception handler logs and re-raises for unexpected errors.",
                                    "This preserves the traceback and allows higher-level handling.",
                                    "Using specific exceptions improves clarity and debugging."
                                ]
                            }
                        ],
                        explanations: [
                            "Broad exception handling can mask real bugs and make programs fragile.",
                            "Catch specific exceptions first, then optionally a general handler.",
                            "Always re-raise or log when catching broadly to avoid silent failures."
                        ]
                    },
                    {
                        description: "Using exceptions for normal control flow",
                        codeExamples: [
                            {
                                description: "Incorrect: using exceptions to break loops",
                                code: `try:
    for i in range(100):
        if i == 50:
            raise StopIteration  # Using exception as control flow
except StopIteration:
    print("Stopped at 50")`,
                                explanations: [
                                    "Exceptions are meant for error conditions, not regular loop termination.",
                                    "This is less efficient and harder to read than a simple break.",
                                    "It can confuse other developers and static analyzers."
                                ]
                            },
                            {
                                description: "Corrected: use break",
                                code: `for i in range(100):
    if i == 50:
        break
print("Stopped at 50")`,
                                explanations: [
                                    "The break statement cleanly exits the loop without exceptions.",
                                    "It is more efficient and idiomatic.",
                                    "Exceptions should be reserved for genuine errors."
                                ]
                            }
                        ],
                        explanations: [
                            "Misusing exceptions for control flow leads to performance overhead and obscures error handling.",
                            "Use standard control flow constructs (break, return, conditions) for normal logic.",
                            "Exceptions are for exceptional situations."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Python Official Documentation - Errors and Exceptions - https://docs.python.org/3/tutorial/errors.html",
                    "Python Official Documentation - Built-in Exceptions - https://docs.python.org/3/library/exceptions.html",
                    "Python Official Documentation - Exception Hierarchy - https://docs.python.org/3/library/exceptions.html#exception-hierarchy",
                    "PEP 8 – Style Guide for Python Code (Exception section) - https://peps.python.org/pep-0008/#programming-recommendations"
                ]
            }
        ]
    },
]

export const PythonExceptionHandling: Components[] = [
    {
        title: "Handling Exceptions with try/except/else/finally",
        definitions: [
            "Exception handling in Python is accomplished with the try statement, which can include except clauses to catch exceptions, an else clause to run code when no exception occurs, and a finally clause to execute cleanup code regardless of whether an exception occurred.",
            "Technically, the try statement encloses a block of code that may raise an exception. Each except clause specifies one or more exception types to catch. The else clause runs if no exception was raised in the try block. The finally clause always runs, whether an exception occurred or not, and is typically used for cleanup. The order is: try, except(s), else, finally.",
            "You can think of try/except like a safety net. You try to do something risky (like reading a file). If something goes wrong, you catch the problem and handle it. The else part runs only if everything went smoothly. The finally part is like a guarantee—no matter what happened, you clean up (like closing the file)."
        ],
        lists: [
            {
                title: "try/except",
                definitions: [
                    "The try/except statement allows you to catch and handle exceptions that occur within the try block.",
                    "Technically, the try block is executed. If an exception occurs, the remaining statements in the try block are skipped, and Python looks for an except clause that matches the exception type. If found, that block is executed. If not, the exception propagates up.",
                    "You write `try:` and put the code that might cause an error. Then `except SomeError:` and put what to do if that error happens. It's like saying: 'Try to do this, but if that specific problem happens, do this instead.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic try/except with specific exception",
                            code: `try:
    num = int(input("Enter a number: "))
    print("You entered:", num)
except ValueError:
    print("That's not a valid number!")`,
                            explanations: [
                                "The try block attempts to convert user input to an integer.",
                                "If the input is not a valid integer, int() raises ValueError.",
                                "The except ValueError block catches that and prints a friendly message.",
                                "The program continues after the except block."
                            ]
                        },
                        {
                            description: "Handling multiple exception types",
                            code: `try:
    value = int("abc")
    result = 10 / 0
except ValueError:
    print("Invalid conversion")
except ZeroDivisionError:
    print("Division by zero")`,
                            explanations: [
                                "The first line raises ValueError, so the second line is skipped.",
                                "The except ValueError catches the first error.",
                                "If the first line succeeded but the second failed, the ZeroDivisionError handler would run.",
                                "Multiple except clauses can be used for different errors."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Reading a file with error handling",
                        codeExamples: [
                            {
                                description: "Handling FileNotFoundError and PermissionError",
                                code: `try:
    with open("nonexistent.txt", "r") as f:
        content = f.read()
except FileNotFoundError:
    print("File not found.")
except PermissionError:
    print("Permission denied.")
except OSError as e:
    print(f"Other OS error: {e}")`,
                                explanations: [
                                    "The open() call may raise FileNotFoundError, PermissionError, or other OSError subclasses.",
                                    "Each specific error is handled separately.",
                                    "The final except OSError catches any other OS-related errors not covered above.",
                                    "This provides granular error handling."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `File not found.`,
                            explanations: [
                                "The file doesn't exist, so open raises FileNotFoundError.",
                                "The first except clause matches and prints the message.",
                                "The program does not crash; it continues after the try/except block."
                            ]
                        },
                        explanations: [
                            "This pattern is essential for robust file I/O.",
                            "Handling specific OS errors allows user-friendly messages.",
                            "The order of except clauses ensures specific errors are caught before general ones."
                        ]
                    }
                ],
                commonCases: [
                    "Validating user input (ValueError, TypeError).",
                    "File operations (FileNotFoundError, PermissionError).",
                    "Network requests (ConnectionError, TimeoutError).",
                    "Database operations (sqlite3.Error, SQLAlchemy exceptions)."
                ]
            },
            {
                title: "try/except/else",
                definitions: [
                    "The else clause in a try statement executes only if no exception was raised in the try block. It is useful for code that should run only after successful execution of the try block.",
                    "Technically, after the try block completes without exception, the else block (if present) is executed. If an exception occurs, the else block is skipped. The else block must come after all except clauses and before finally.",
                    "The else part is like a 'success' section. You try to do something, handle errors with except, but if everything goes right, you do the else part. It keeps the try block clean and separates success logic from error handling."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Using else to process data after successful read",
                            code: `try:
    f = open("data.txt", "r")
except FileNotFoundError:
    print("File not found")
else:
    content = f.read()
    print(content)
    f.close()`,
                            explanations: [
                                "The try block only attempts to open the file.",
                                "If FileNotFoundError occurs, the except block runs.",
                                "If the file opens successfully, the else block reads and prints the content, then closes the file.",
                                "This avoids including the read/close in the try block, which could mask errors from those operations."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using else to validate after a successful operation",
                        codeExamples: [
                            {
                                description: "Checking if a number is positive after successful conversion",
                                code: `try:
    num = int(input("Enter a positive number: "))
except ValueError:
    print("Invalid input")
else:
    if num > 0:
        print("Good!")
    else:
        print("Number must be positive")`,
                                explanations: [
                                    "The try block converts input to int.",
                                    "ValueError is caught if conversion fails.",
                                    "If conversion succeeds, the else block checks positivity.",
                                    "The if-else inside else handles the valid integer case.",
                                    "This separates concerns: parsing vs validation."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Enter a positive number: 5
Good!`,
                            explanations: [
                                "User enters 5, which converts to int 5 without error.",
                                "The else block runs, checks 5 > 0, prints 'Good!'.",
                                "If user entered -5, it would print 'Number must be positive'."
                            ]
                        },
                        explanations: [
                            "The else clause is useful when you want to perform additional steps only on success.",
                            "It keeps the try block focused solely on the operation that may raise.",
                            "This pattern enhances readability and maintainability."
                        ]
                    }
                ],
                commonCases: [
                    "Opening files and then processing contents.",
                    "Parsing data and then validating parsed results.",
                    "Establishing network connections and then sending/receiving data.",
                    "Database transactions: commit only if no exception occurred."
                ]
            },
            {
                title: "try/finally",
                definitions: [
                    "The finally clause in a try statement is used to specify cleanup actions that must be executed under all circumstances, whether an exception occurred or not.",
                    "Technically, the finally block is always executed after the try block and any except or else blocks, regardless of whether an exception was raised. If an exception occurs and is not handled, it is temporarily saved, the finally block runs, and then the exception is re-raised. finally is often used for releasing resources.",
                    "The finally part is like a promise: 'No matter what happens, I will do this.' It's used for things like closing a file, releasing a lock, or cleaning up temporary resources, so they don't leak even if an error occurs."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Using finally to close a file",
                            code: `f = open("log.txt", "w")
try:
    f.write("Hello")
    # Simulate an error
    1 / 0
finally:
    f.close()
    print("File closed")`,
                            explanations: [
                                "The file is opened before the try.",
                                "The try block writes and then raises ZeroDivisionError.",
                                "The finally block closes the file regardless of the error.",
                                "After finally, the ZeroDivisionError propagates, but the file is safely closed.",
                                "Output shows 'File closed' before the traceback."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Ensuring a lock is released",
                        codeExamples: [
                            {
                                description: "Using finally to release a threading lock",
                                code: `import threading

lock = threading.Lock()
lock.acquire()
try:
    # Critical section
    print("Lock acquired, doing work")
    # Simulate error
    raise RuntimeError("Something failed")
finally:
    lock.release()
    print("Lock released")`,
                                explanations: [
                                    "The lock is acquired before try.",
                                    "The try block prints and raises RuntimeError.",
                                    "The finally block releases the lock and prints.",
                                    "The RuntimeError propagates after finally, but the lock is released, preventing deadlock.",
                                    "Output shows 'Lock acquired...' then 'Lock released', then traceback."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Lock acquired, doing work
Lock released
Traceback (most recent call last):
  ...
RuntimeError: Something failed`,
                            explanations: [
                                "First line is from try block.",
                                "Second line is from finally block, executed before propagation.",
                                "Then the exception traceback is printed because the exception is re-raised after finally.",
                                "The lock is properly released before the program crashes."
                            ]
                        },
                        explanations: [
                            "finally is crucial for resource management in concurrent programming.",
                            "It ensures that locks, file handles, sockets, etc., are released even on error.",
                            "Using context managers (with statement) is often simpler and safer."
                        ]
                    }
                ],
                commonCases: [
                    "Closing files, sockets, or database connections.",
                    "Releasing threading locks or semaphores.",
                    "Performing cleanup of temporary files or directories.",
                    "Ensuring a transaction is rolled back if an error occurs (though usually handled in except)."
                ]
            },
            {
                title: "try/except/finally combined",
                definitions: [
                    "The full try statement can include except, else, and finally clauses in a defined order to handle exceptions, run success-only code, and perform cleanup.",
                    "Technically, the order is: try block, then one or more except clauses (optional but at least one of except or finally must be present), then else (optional), then finally (optional). The execution flow is: try block runs; if exception, matching except runs; if no exception, else runs; finally always runs last.",
                    "You can combine all parts: try something, catch specific errors, run extra code if it worked, and always clean up. It's like a complete safety protocol for risky operations."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Full try/except/else/finally example",
                            code: `def read_config(filename):
    f = None
    try:
        f = open(filename, 'r')
        data = f.read()
    except FileNotFoundError:
        print("Config file not found")
        return None
    except PermissionError:
        print("Permission denied")
        return None
    else:
        print("Config loaded successfully")
        return data
    finally:
        if f:
            f.close()
            print("File closed")

config = read_config("config.ini")
if config:
    print(config)`,
                                explanations: [
                                    "The try block opens and reads the file.",
                                    "except clauses handle specific errors and return None.",
                                    "else block returns the data if no exception occurred.",
                                    "finally block ensures the file is closed, regardless of exception or return.",
                                    "The order ensures cleanup happens even if a return is executed in except or else."
                                ]
                            }
                        ]
                    },
                examples: [
                    {
                        description: "Robust file reading with full error handling",
                        codeExamples: [
                            {
                                description: "Reading a file with all clauses",
                                code: `def process_file(path):
    try:
        with open(path, 'r') as f:  # context manager handles close
            content = f.read()
    except FileNotFoundError:
        print(f"Error: {path} not found")
        return ""
    except IsADirectoryError:
        print(f"Error: {path} is a directory")
        return ""
    except OSError as e:
        print(f"OS error: {e}")
        return ""
    else:
        print("File read successfully")
        return content.upper()
    finally:
        print("Finished processing file")

result = process_file("data.txt")
print("Result:", result)`,
                                explanations: [
                                    "The with statement ensures file closure even if an exception occurs, so a separate finally for closing is not needed, but finally is used for a final message.",
                                    "except clauses handle different file-related errors.",
                                    "else block transforms content to uppercase and returns it.",
                                    "finally prints a completion message regardless of success or failure.",
                                    "The output depends on whether data.txt exists."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `File read successfully
Finished processing file
Result: HELLO WORLD`,
                            explanations: [
                                "Assuming data.txt exists and contains 'Hello World'.",
                                "The else block runs because no exception, prints success message, returns uppercase content.",
                                "The finally block prints 'Finished processing file'.",
                                "Then the result is printed from the caller.",
                                "If file not found, the except would handle and return empty string."
                            ]
                        },
                        explanations: [
                            "This demonstrates the complete try statement.",
                            "Using with for file handling reduces the need for manual finally for closing, but finally is still useful for other cleanup or logging.",
                            "The combination provides comprehensive error handling and cleanup."
                        ]
                    }
                ],
                commonCases: [
                    "Reading configuration files with fallback defaults.",
                    "Executing database transactions with commit/rollback and connection close.",
                    "Making network requests and ensuring sockets are closed.",
                    "Processing user input with validation and cleanup of temporary data."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Catching an exception but not handling it properly (swallowing)",
                        codeExamples: [
                            {
                                description: "Incorrect: empty except block",
                                code: `try:
    risky_operation()
except:
    pass  # Silently ignore error`,
                                explanations: [
                                    "This catches all exceptions and does nothing, hiding the error.",
                                    "The program continues as if nothing happened, possibly in an inconsistent state.",
                                    "Debugging becomes very difficult because no traceback or log is produced."
                                ]
                            },
                            {
                                description: "Corrected: at least log the exception",
                                code: `import logging

try:
    risky_operation()
except Exception as e:
    logging.error(f"Operation failed: {e}", exc_info=True)
    # Optionally re-raise or handle gracefully`,
                                explanations: [
                                    "Logging the exception with exc_info=True records the traceback.",
                                    "This provides visibility into errors for later debugging.",
                                    "Re-raising can be added if the error should propagate.",
                                    "Specific exceptions can be caught instead of general Exception."
                                ]
                            }
                        ],
                        explanations: [
                            "Swallowing exceptions is a common anti-pattern.",
                            "Always log, re-raise, or handle the error in a meaningful way.",
                            "Using logging with exc_info is best practice."
                        ]
                    },
                    {
                        description: "Using finally with return, which masks exceptions",
                        codeExamples: [
                            {
                                description: "Incorrect: return in finally",
                                code: `def test():
    try:
        return 1 / 0  # Raises ZeroDivisionError
    finally:
        return 0  # This return suppresses the exception and returns 0

print(test())  # Prints 0, no error`,
                                explanations: [
                                    "The try block attempts to return 1/0, which raises ZeroDivisionError.",
                                    "Before the exception propagates, the finally block executes.",
                                    "The return 0 in finally overrides the exception and returns 0 normally.",
                                    "This hides the error and can lead to unexpected behavior."
                                ]
                            },
                            {
                                description: "Corrected: avoid return in finally",
                                code: `def test():
    try:
        return 1 / 0
    finally:
        # Cleanup only, no return
        print("Cleanup")

# This will raise ZeroDivisionError after printing Cleanup
print(test())`,
                                explanations: [
                                    "Removing return from finally allows the exception to propagate.",
                                    "The finally block still runs (prints 'Cleanup'), but then the exception is raised.",
                                    "The program will display the traceback after the cleanup message.",
                                    "If a return is needed, consider restructuring the code."
                                ]
                            }
                        ],
                        explanations: [
                            "Returning from finally is almost always a bad idea because it suppresses exceptions.",
                            "Use finally only for cleanup, not for control flow.",
                            "If you must conditionally handle exceptions, use except."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Python Official Documentation - The try statement - https://docs.python.org/3/reference/compound_stmts.html#the-try-statement",
                    "Python Official Documentation - Errors and Exceptions (Handling Exceptions) - https://docs.python.org/3/tutorial/errors.html#handling-exceptions",
                    "Python Official Documentation - Context Managers - https://docs.python.org/3/library/contextlib.html",
                    "PEP 8 – Programming Recommendations (Exceptions) - https://peps.python.org/pep-0008/#programming-recommendations"
                ]
            }
        ]
    },
]

export const PythonRaisingExceptions: Components[] = [
    {
        title: "Raising Exceptions",
        definitions: [
            "Raising an exception means deliberately triggering an exception in your code using the raise statement. This can be used to signal errors, re-raise caught exceptions, or raise custom exceptions.",
            "Technically, the raise statement creates an instance of an exception class (either built-in or custom) and propagates it up the call stack. It can include a message string or use exception chaining with `raise ... from ...`. The exception object can be captured and inspected by except clauses.",
            "Sometimes you want to intentionally cause an error because something in your code's logic has gone wrong—like if a function receives an invalid argument. You can 'raise' a specific error to tell the caller that something is wrong, and they can catch it and respond."
        ],
        lists: [
            {
                title: "The raise Statement",
                definitions: [
                    "The raise statement is used to manually trigger an exception, optionally with a specific exception class and message.",
                    "Technically, `raise` can be used in three forms: `raise ExceptionClass`, `raise ExceptionClass(\"message\")`, or `raise` (to re-raise the current exception). It creates an exception instance and begins the propagation process. If not caught, the program terminates.",
                    "You can write `raise ValueError(\"Invalid input\")` to say: 'Stop here, something is wrong, and I'm throwing a ValueError with this message.' The code that called your function can then catch that error and handle it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Raising a built-in exception with message",
                            code: `def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

try:
    result = divide(10, 0)
except ValueError as e:
    print(e)`,
                            explanations: [
                                "The divide function checks if b is zero and raises ValueError with a message.",
                                "The try block calls divide, which raises the exception.",
                                "The except catches ValueError and prints the message.",
                                "Output: Cannot divide by zero"
                            ]
                        },
                        {
                            description: "Re-raising an exception",
                            code: `try:
    x = int("abc")
except ValueError:
    print("Logging error...")
    raise  # Re-raises the same ValueError`,
                            explanations: [
                                "The initial ValueError from int() is caught.",
                                "The except block logs and then uses bare raise to re-raise the same exception.",
                                "The exception continues propagating to the caller or terminates the program.",
                                "This preserves the original traceback."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Raising custom exceptions in a validation function",
                        codeExamples: [
                            {
                                description: "Function that validates age and raises exceptions",
                                code: `def validate_age(age):
    if not isinstance(age, int):
        raise TypeError("Age must be an integer")
    if age < 0:
        raise ValueError("Age cannot be negative")
    if age > 150:
        raise ValueError("Age is unrealistic")
    return True

try:
    validate_age("twenty")
except TypeError as e:
    print(f"Type error: {e}")
except ValueError as e:
    print(f"Value error: {e}")`,
                                explanations: [
                                    "The function checks type and value constraints.",
                                    "It raises TypeError for wrong type, ValueError for out-of-range.",
                                    "The try/except handles each specific error and prints a message.",
                                    "If age is valid, the function returns True and no exception is raised."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Type error: Age must be an integer`,
                            explanations: [
                                "Calling validate_age('twenty') passes a string, so the first check fails.",
                                "TypeError is raised and caught by the except TypeError clause.",
                                "The message is printed.",
                                "If called with a negative int, it would raise ValueError."
                            ]
                        },
                        explanations: [
                            "Raising exceptions with clear messages helps the caller understand the problem.",
                            "Specific exception types allow the caller to handle different errors differently.",
                            "This pattern is common in library code and API design."
                        ]
                    }
                ],
                commonCases: [
                    "Enforcing function preconditions (e.g., non-empty arguments).",
                    "Signaling invalid state or configuration.",
                    "Propagating errors from lower-level code after wrapping them.",
                    "Creating custom exceptions for domain-specific errors."
                ]
            },
            {
                title: "Exception Chaining (raise ... from)",
                definitions: [
                    "Exception chaining is a mechanism where one exception is raised in the context of another, preserving both exceptions in the traceback and establishing a causal relationship.",
                    "Technically, `raise NewException from original_exception` sets the __cause__ attribute of the new exception to the original. If using `raise NewException from None`, the __suppress_context__ flag is set to True, hiding the original context. The traceback displays both exceptions, showing the chain.",
                    "Imagine you're translating a document and you make an error because of an earlier mistake. Exception chaining lets you say: 'This new error happened because of that original error.' It keeps the history so you can trace back to the root cause."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Using raise ... from to chain exceptions",
                            code: `try:
    # Simulate a low-level error
    raise ConnectionError("Network unreachable")
except ConnectionError as e:
    raise RuntimeError("Failed to fetch data") from e`,
                            explanations: [
                                "The try block raises ConnectionError.",
                                "The except catches it and raises a new RuntimeError, chaining the original as the cause.",
                                "The traceback will show both exceptions, with RuntimeError as the direct cause and ConnectionError as the original.",
                                "The __cause__ attribute of RuntimeError is set to the ConnectionError instance."
                            ]
                        },
                        {
                            description: "Suppressing context with from None",
                            code: `try:
    raise ValueError("Original error")
except ValueError:
    raise TypeError("New error") from None`,
                            explanations: [
                                "Using `from None` suppresses the automatic context display of the original ValueError.",
                                "The TypeError is raised without showing the original as context (though __context__ is still set but suppressed).",
                                "This is useful when the original error is irrelevant or would confuse the user."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Translating exceptions in a data access layer",
                        codeExamples: [
                            {
                                description: "Wrapping a database error into a custom exception",
                                code: `class DatabaseError(Exception):
    pass

def fetch_user(user_id):
    try:
        # Simulate a low-level database error
        raise OSError("Connection lost")
    except OSError as e:
        raise DatabaseError(f"Could not fetch user {user_id}") from e

try:
    fetch_user(42)
except DatabaseError as e:
    print(f"Database error: {e}")
    print(f"Caused by: {e.__cause__}")`,
                                explanations: [
                                    "A custom DatabaseError is defined.",
                                    "fetch_user catches OSError and raises DatabaseError, chaining the original.",
                                    "The caller catches DatabaseError and can access the cause via __cause__.",
                                    "Output shows the database error message and the original cause.",
                                    "This pattern is common in layered architectures."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Database error: Could not fetch user 42
Caused by: Connection lost`,
                            explanations: [
                                "The DatabaseError message includes the user id.",
                                "e.__cause__ is the original OSError instance, which prints 'Connection lost'.",
                                "This preserves the root cause for debugging.",
                                "The traceback would also show both exceptions if not caught."
                            ]
                        },
                        explanations: [
                            "Exception chaining is essential for maintaining error context across abstraction layers.",
                            "It allows higher-level code to handle domain-specific errors while retaining low-level details.",
                            "Using from None is appropriate when the original error is not useful for the caller."
                        ]
                    }
                ],
                commonCases: [
                    "Wrapping low-level exceptions (e.g., socket.error) into application-specific exceptions.",
                    "Converting library exceptions to a unified error type in an API.",
                    "Preserving cause when re-raising after logging or partial handling.",
                    "Hiding implementation details with from None in public APIs."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Raising a string instead of an exception class",
                        codeExamples: [
                            {
                                description: "Incorrect: raise 'Error message' (Python 3)",
                                code: `try:
    raise "Something went wrong"
except:
    print("Caught")`,
                                explanations: [
                                    "In Python 3, raise requires an exception class or instance, not a string.",
                                    "This raises TypeError: exceptions must derive from BaseException.",
                                    "The code will not execute as intended; the except block will not catch it because it's a TypeError in the raise statement itself."
                                ]
                            },
                            {
                                description: "Corrected: raise an exception instance",
                                code: `try:
    raise ValueError("Something went wrong")
except ValueError as e:
    print(f"Caught: {e}")`,
                                explanations: [
                                    "Now the raise statement uses a proper exception class with a message.",
                                    "The except ValueError catches it and prints the message.",
                                    "This is the correct way to raise errors."
                                ]
                            }
                        ],
                        explanations: [
                            "Python 3 changed the raise syntax; strings are not allowed.",
                            "Always use an exception class or instance.",
                            "This is a common mistake for developers migrating from Python 2."
                        ]
                    },
                    {
                        description: "Using bare raise outside an except block",
                        codeExamples: [
                            {
                                description: "Incorrect: bare raise outside except",
                                code: `def some_function():
    raise  # No active exception, causes RuntimeError

some_function()`,
                                explanations: [
                                    "Bare raise is only valid inside an except block where an exception is being handled.",
                                    "Outside an except block, it raises RuntimeError: No active exception to re-raise.",
                                    "This is a logic error; the developer probably intended to raise a specific exception."
                                ]
                            },
                            {
                                description: "Corrected: raise a specific exception",
                                code: `def some_function():
    raise RuntimeError("An error occurred")

some_function()`,
                                explanations: [
                                    "Now the function raises a RuntimeError with a clear message.",
                                    "If the intent was to re-raise an existing exception, move the raise inside the except block.",
                                    "This avoids the confusing RuntimeError about no active exception."
                                ]
                            }
                        ],
                        explanations: [
                            "Bare raise is a special form for re-raising; it should only be used in except blocks.",
                            "Misusing it leads to confusing errors.",
                            "Always specify the exception type when raising manually."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Python Official Documentation - The raise statement - https://docs.python.org/3/reference/simple_stmts.html#the-raise-statement",
                    "Python Official Documentation - Exception Chaining - https://docs.python.org/3/tutorial/errors.html#exception-chaining",
                    "Python Official Documentation - Built-in Exceptions - https://docs.python.org/3/library/exceptions.html"
                ]
            }
        ]
    },
]

export const PythonCustomExceptions: Components[] = [
    {
        title: "Custom Exceptions",
        definitions: [
            "Custom exceptions are user-defined exception classes that inherit from Python's built-in Exception class (or its subclasses) to represent application-specific error conditions.",
            "Technically, a custom exception is defined by subclassing Exception (or another exception class) and optionally adding custom attributes or methods. It can be raised with the raise statement and caught like any built-in exception. Custom exceptions should follow naming conventions (ending with 'Error' or 'Exception').",
            "Sometimes the built-in errors don't describe your problem well. You can create your own error type, like `class MyAppError(Exception): pass`, and raise it when something specific to your application goes wrong. It's like making a custom warning label."
        ],
        lists: [
            {
                title: "Defining a Custom Exception Class",
                definitions: [
                    "A custom exception class is created by inheriting from Exception or a more specific exception class, allowing you to define application-specific errors.",
                    "Technically, you define a new class that extends Exception. You can add an __init__ method to customize the message or store additional data. The class inherits all exception behavior and can be raised and caught normally.",
                    "To make your own error type, you write `class MyError(Exception): pass`. Now you can `raise MyError(\"Something went wrong\")` and catch it with `except MyError`."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic custom exception",
                            code: `class InvalidInputError(Exception):
    """Raised when input is invalid."""
    pass

def process_input(value):
    if value < 0:
        raise InvalidInputError("Value must be non-negative")
    return value * 2

try:
    process_input(-5)
except InvalidInputError as e:
    print(f"Error: {e}")`,
                            explanations: [
                                "InvalidInputError is a custom exception inheriting from Exception.",
                                "The function raises it when value is negative.",
                                "The except clause catches the custom exception and prints the message.",
                                "The docstring helps document the exception."
                            ]
                        },
                        {
                            description: "Custom exception with additional attributes",
                            code: `class InsufficientFundsError(Exception):
    def __init__(self, balance, amount):
        self.balance = balance
        self.amount = amount
        super().__init__(f"Insufficient funds: balance={balance}, needed={amount}")

def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientFundsError(balance, amount)
    return balance - amount

try:
    withdraw(100, 150)
except InsufficientFundsError as e:
    print(f"Error: {e}")
    print(f"Current balance: {e.balance}, Requested: {e.amount}")`,
                            explanations: [
                                "InsufficientFundsError extends Exception and overrides __init__.",
                                "It stores balance and amount as instance attributes.",
                                "The super().__init__ call sets the error message.",
                                "The except block can access e.balance and e.amount for more context.",
                                "This is useful for programmatic handling."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Creating a hierarchy of custom exceptions",
                        codeExamples: [
                            {
                                description: "Base application error and subclasses",
                                code: `class AppError(Exception):
    """Base class for application errors."""
    pass

class DatabaseError(AppError):
    """Raised for database-related errors."""
    pass

class NetworkError(AppError):
    """Raised for network-related errors."""
    pass

def connect():
    raise NetworkError("Connection timeout")

try:
    connect()
except AppError as e:
    # Catches both DatabaseError and NetworkError
    print(f"Application error: {e}")`,
                                explanations: [
                                    "AppError is the base for all application errors.",
                                    "DatabaseError and NetworkError inherit from AppError.",
                                    "connect() raises NetworkError.",
                                    "The except AppError catches any subclass, allowing broad handling.",
                                    "Specific handling could be done with more specific except clauses."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Application error: Connection timeout`,
                            explanations: [
                                "The raised NetworkError is an instance of AppError.",
                                "The except AppError matches and prints the message.",
                                "This demonstrates hierarchical handling of custom exceptions."
                            ]
                        },
                        explanations: [
                            "Custom exception hierarchies allow flexible error handling.",
                            "Callers can choose to catch the general AppError or specific subclasses.",
                            "This pattern is common in large applications and libraries."
                        ]
                    }
                ],
                commonCases: [
                    "Defining errors for a library or framework (e.g., requests.RequestException).",
                    "Creating domain-specific errors in business applications (e.g., InsufficientFundsError).",
                    "Wrapping low-level exceptions into application-level errors with added context.",
                    "Establishing a base exception class for an entire project."
                ]
            },
            {
                title: "Inheriting from Exception vs BaseException",
                definitions: [
                    "When creating custom exceptions, you typically inherit from Exception, not BaseException, because Exception represents normal error conditions that can be handled by application code. BaseException is reserved for system-exiting exceptions like SystemExit and KeyboardInterrupt.",
                    "Technically, Exception is a subclass of BaseException but also serves as the base for all regular exceptions. Inheriting from Exception ensures that your exception is caught by except Exception and bare except. Inheriting from BaseException makes your exception uncatchable by those and can interfere with program termination.",
                    "Think of Exception as the 'normal problems' category, and BaseException as the 'special problems that end the program' category. For your custom errors, you want them to be normal problems, so inherit from Exception."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Difference in catching behavior",
                            code: `class MyException(Exception):
    pass

class MyBaseException(BaseException):
    pass

try:
    raise MyException()
except Exception:
    print("Caught MyException via Exception")

try:
    raise MyBaseException()
except Exception:
    print("This won't execute")  # Not caught
except BaseException:
    print("Caught MyBaseException via BaseException")`,
                            explanations: [
                                "MyException inherits from Exception, so except Exception catches it.",
                                "MyBaseException inherits from BaseException, so it is not caught by except Exception.",
                                "It must be caught with except BaseException or a bare except.",
                                "This demonstrates why custom exceptions should inherit from Exception."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Why inheriting from BaseException is dangerous",
                        codeExamples: [
                            {
                                description: "Custom exception that bypasses normal handling",
                                code: `class CriticalError(BaseException):
    pass

try:
    raise CriticalError("Critical")
except Exception:
    print("This won't catch")
# Program will terminate if no BaseException handler

# To handle it, you must catch BaseException
try:
    raise CriticalError("Critical")
except BaseException as e:
    print("Caught:", e)`,
                                explanations: [
                                    "CriticalError inherits from BaseException.",
                                    "The first try/except Exception does not catch it, so it would propagate.",
                                    "The second try catches BaseException and prints the message.",
                                    "This shows that such exceptions are treated like system exits, which is usually not desired."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Caught: Critical`,
                            explanations: [
                                "The first try/except does not catch, so the exception would propagate and terminate the program if not for the second try.",
                                "The second try catches the BaseException and prints.",
                                "In practice, you would not want custom errors to behave this way."
                            ]
                        },
                        explanations: [
                            "Inheriting from BaseException is almost always wrong for custom errors.",
                            "It makes your error bypass normal exception handling, similar to KeyboardInterrupt.",
                            "Stick with Exception to ensure your errors are handled as expected."
                        ]
                    }
                ],
                commonCases: [
                    "Ensuring custom exceptions are caught by generic error handlers.",
                    "Avoiding accidental interception of KeyboardInterrupt or SystemExit.",
                    "Designing exception hierarchies where a base class derives from Exception."
                ]
            },
            {
                title: "Adding Custom Attributes and Methods",
                definitions: [
                    "Custom exception classes can include additional attributes and methods to carry context about the error, making it easier for handlers to understand and respond.",
                    "Technically, you can define an __init__ method to initialize extra attributes, call super().__init__(message) to set the standard error message, and define any helper methods. These attributes can be accessed in except blocks.",
                    "You can make your exception carry extra information, like an error code or the data that caused the problem. For example, an InsufficientFundsError could store the current balance and the requested amount, so the handler can use those values."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Custom exception with attributes and method",
                            code: `class ValidationError(Exception):
    def __init__(self, field, message):
        self.field = field
        self.message = message
        super().__init__(f"{field}: {message}")

    def get_detail(self):
        return f"Error in field '{self.field}': {self.message}"

try:
    raise ValidationError("email", "Invalid format")
except ValidationError as e:
    print(e)               # prints: email: Invalid format
    print(e.field)         # prints: email
    print(e.get_detail())  # prints: Error in field 'email': Invalid format`,
                            explanations: [
                                "The __init__ stores field and message as attributes.",
                                "super().__init__ sets the base message.",
                                "A custom method get_detail provides a formatted detail.",
                                "The except block accesses attributes and calls the method.",
                                "This pattern is useful for structured error handling."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using custom attributes for error handling",
                        codeExamples: [
                            {
                                description: "Handling a custom exception with error codes",
                                code: `class APIError(Exception):
    def __init__(self, status_code, message):
        self.status_code = status_code
        super().__init__(message)

def fetch_data():
    # Simulate API error
    raise APIError(404, "Resource not found")

try:
    fetch_data()
except APIError as e:
    if e.status_code == 404:
        print("The requested resource does not exist.")
    elif e.status_code == 500:
        print("Server error.")
    else:
        print(f"Other error: {e}")`,
                                explanations: [
                                    "APIError stores status_code and message.",
                                    "fetch_data raises it with 404.",
                                    "The except block checks status_code to decide handling.",
                                    "This allows more granular response than just message matching.",
                                    "Output: The requested resource does not exist."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `The requested resource does not exist.`,
                            explanations: [
                                "The status_code 404 matches the first condition.",
                                "The handler prints the appropriate message.",
                                "If the status code were different, another branch would execute."
                            ]
                        },
                        explanations: [
                            "Attaching structured data to exceptions enables robust error handling.",
                            "It avoids string parsing and makes code more maintainable.",
                            "Common in libraries that deal with external services (e.g., requests.HTTPError)."
                        ]
                    }
                ],
                commonCases: [
                    "Including error codes or categories in exceptions for programmatic handling.",
                    "Storing the input data that caused the error for debugging.",
                    "Adding timestamps or user context to exceptions.",
                    "Creating custom __str__ or __repr__ for better logging."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Not calling super().__init__ in custom exception",
                        codeExamples: [
                            {
                                description: "Incorrect: missing super().__init__",
                                code: `class MyError(Exception):
    def __init__(self, message):
        self.message = message
        # super().__init__(message) is missing

try:
    raise MyError("test")
except MyError as e:
    print(str(e))  # Prints empty string instead of 'test'`,
                                explanations: [
                                    "Without calling super().__init__, the base Exception is not initialized with the message.",
                                    "The exception's args are empty, so str(e) returns ''.",
                                    "This leads to unhelpful error messages."
                                ]
                            },
                            {
                                description: "Corrected: call super().__init__",
                                code: `class MyError(Exception):
    def __init__(self, message):
        self.message = message
        super().__init__(message)

try:
    raise MyError("test")
except MyError as e:
    print(str(e))  # Prints 'test'`,
                                explanations: [
                                    "Now super().__init__ sets the message, so str(e) returns 'test'.",
                                    "The custom attribute self.message is also available.",
                                    "This ensures proper exception behavior."
                                ]
                            }
                        ],
                        explanations: [
                            "Forgetting to initialize the base Exception is a common mistake.",
                            "It results in empty messages and confusing errors.",
                            "Always call super().__init__ with the message in custom exception __init__."
                        ]
                    },
                    {
                        description: "Using a custom exception without inheriting from Exception",
                        codeExamples: [
                            {
                                description: "Incorrect: custom exception as plain class",
                                code: `class MyError:
    pass

try:
    raise MyError()
except Exception:
    print("This won't catch MyError")`,
                                explanations: [
                                    "MyError does not inherit from BaseException, so raise MyError() raises a TypeError because it is not an exception.",
                                    "The code fails before reaching the except block.",
                                    "The except Exception will not catch it because the raise itself is invalid."
                                ]
                            },
                            {
                                description: "Corrected: inherit from Exception",
                                code: `class MyError(Exception):
    pass

try:
    raise MyError()
except Exception:
    print("Caught MyError")`,
                                explanations: [
                                    "Now MyError is a proper exception.",
                                    "Raising it works, and except Exception catches it.",
                                    "This is the correct way to define custom exceptions."
                                ]
                            }
                        ],
                        explanations: [
                            "All exceptions must be subclasses of BaseException.",
                            "Inheriting from Exception is the standard for custom errors.",
                            "Forgetting inheritance leads to immediate TypeError when raising."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Python Official Documentation - User-defined Exceptions - https://docs.python.org/3/tutorial/errors.html#user-defined-exceptions",
                    "Python Official Documentation - Exception class - https://docs.python.org/3/library/exceptions.html#Exception",
                    "PEP 8 – Naming Conventions (Exceptions) - https://peps.python.org/pep-0008/#exception-names"
                ]
            }
        ]
    },
]

export const PythonAssertions: Components[] = [
    {
        title: "Assertions",
        definitions: [
            "Assertions are debugging aids that test a condition and raise an AssertionError if the condition is false. They are used to check internal invariants and assumptions in code.",
            "Technically, the assert statement evaluates a boolean expression. If it is false, it raises AssertionError with an optional message. Assertions can be globally disabled by running Python with the -O (optimize) flag, which removes assert statements. They are intended for development-time checks, not runtime error handling.",
            "An assertion is like saying: 'I believe this is true; if it's not, something is very wrong.' It's a quick way to catch bugs early by verifying that your code's assumptions hold. For example, you might assert that a list is not empty before accessing its first element."
        ],
        lists: [
            {
                title: "The assert Statement",
                definitions: [
                    "The assert statement is used to test a condition and raise an AssertionError if the condition is false, optionally with a message.",
                    "Technically, `assert condition, message` is equivalent to `if not condition: raise AssertionError(message)`. It is used for internal checks that should never fail in correct code. Assertions are stripped when optimization is enabled (-O).",
                    "You write `assert x > 0, \"x must be positive\"` to say: 'I expect x to be positive; if not, stop and show this error.' It's a quick sanity check."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic assert usage",
                            code: `def get_first(lst):
    assert len(lst) > 0, "List must not be empty"
    return lst[0]

print(get_first([1, 2, 3]))  # Works
# print(get_first([]))  # Raises AssertionError`,
                            explanations: [
                                "The function asserts that the list is non-empty before accessing index 0.",
                                "If the assertion fails, AssertionError with the message is raised.",
                                "If it succeeds, the first element is returned.",
                                "The commented-out call would raise AssertionError."
                            ]
                        },
                        {
                            description: "Using assert with a message",
                            code: `def divide(a, b):
    assert b != 0, "Cannot divide by zero"
    return a / b

try:
    divide(10, 0)
except AssertionError as e:
    print(f"Assertion failed: {e}")`,
                            explanations: [
                                "The assert checks that b is not zero.",
                                "If b is zero, AssertionError is raised with the message.",
                                "The except block catches it and prints the message.",
                                "This shows that AssertionError can be caught like any exception."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using assert for preconditions and postconditions",
                        codeExamples: [
                            {
                                description: "Checking input type and result",
                                code: `def square_root(x):
    assert isinstance(x, (int, float)), "Input must be numeric"
    assert x >= 0, "Input must be non-negative"
    result = x ** 0.5
    assert result >= 0, "Result should be non-negative"
    return result

print(square_root(9))   # 3.0
# square_root(-1) would raise AssertionError`,
                                explanations: [
                                    "The first assert checks that x is numeric.",
                                    "The second assert checks that x is non-negative.",
                                    "After calculation, a postcondition assert verifies the result.",
                                    "These checks help catch bugs during development.",
                                    "In production with -O, these checks are skipped."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `3.0`,
                            explanations: [
                                "square_root(9) passes all assertions and returns 3.0.",
                                "If called with a negative number, the second assert would fail and raise AssertionError.",
                                "This is a common pattern for debugging."
                            ]
                        },
                        explanations: [
                            "Assertions are excellent for checking invariants in functions.",
                            "They document the expected state at various points.",
                            "They are cheap and can be disabled in production."
                        ]
                    }
                ],
                commonCases: [
                    "Validating function preconditions (e.g., non-empty list, positive number).",
                    "Checking class invariants in methods.",
                    "Testing internal state after complex operations.",
                    "Debugging assumptions during development."
                ]
            },
            {
                title: "Disabling Assertions",
                definitions: [
                    "Assertions can be globally disabled by running Python with the -O (optimize) flag or by setting the PYTHONOPTIMIZE environment variable. When disabled, assert statements are removed from the bytecode.",
                    "Technically, when Python is run with -O, the __debug__ constant is set to False, and the compiler omits assert statements. This can improve performance by skipping checks, but it also means that any assert-based validation will not run.",
                    "You can turn off all assertions when you run your program by adding -O, like `python -O script.py`. This makes the program ignore all assert lines, which can make it faster but also removes your safety checks."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Demonstrating effect of -O flag (conceptual)",
                            code: `# script.py
def test():
    assert False, "This should fail"

test()
print("Done")

# Run normally: AssertionError
# Run with python -O script.py: prints Done`,
                            explanations: [
                                "The assert statement would normally raise AssertionError.",
                                "When run with -O, the assert is removed, so no error occurs.",
                                "The print('Done') executes.",
                                "This shows how assertions can be disabled."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using __debug__ to conditionally include debugging code",
                        codeExamples: [
                            {
                                description: "Code that runs only when assertions are enabled",
                                code: `def process(data):
    if __debug__:
        print("Debug mode: processing", data)
    # Actual processing
    return len(data)

print(process("hello"))`,
                                explanations: [
                                    "The if __debug__ block executes only when running without -O.",
                                    "In normal mode, it prints debug info.",
                                    "With -O, the block is skipped, improving performance.",
                                    "This is a way to include debug-only code."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Debug mode: processing hello\n5`,
                            explanations: [
                                "In normal execution, the debug message is printed.",
                                "Then len('hello') returns 5.",
                                "If run with -O, only '5' would be printed."
                            ]
                        },
                        explanations: [
                            "__debug__ is a convenient way to include debug-only code without affecting production.",
                            "It is tied to the optimization flag.",
                            "This pattern is less common than using logging with levels."
                        ]
                    }
                ],
                commonCases: [
                    "Ensuring that code relying on assert is not used in production.",
                    "Running test suites with assertions enabled and production with disabled.",
                    "Using __debug__ for optional debug logging."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using assert for input validation instead of exceptions",
                        codeExamples: [
                            {
                                description: "Incorrect: assert for user input validation",
                                code: `def get_age():
    age = input("Enter your age: ")
    assert age.isdigit(), "Age must be a number"
    return int(age)

get_age()  # If user enters 'abc', AssertionError, but if -O, assertion skipped`,
                                explanations: [
                                    "This uses assert to validate user input.",
                                    "If the user enters non-digits, AssertionError is raised, but it's not a friendly error.",
                                    "If the program is run with -O, the assert is removed, and the code may crash later with ValueError.",
                                    "Assertions are for internal invariants, not external input."
                                ]
                            },
                            {
                                description: "Corrected: use if and raise ValueError",
                                code: `def get_age():
    age = input("Enter your age: ")
    if not age.isdigit():
        raise ValueError("Age must be a number")
    return int(age)

try:
    get_age()
except ValueError as e:
    print(e)`,
                                explanations: [
                                    "Now invalid input raises ValueError, which is not disabled by -O.",
                                    "The error is handled gracefully.",
                                    "This is the proper way to validate user input."
                                ]
                            }
                        ],
                        explanations: [
                            "Assertions should not be used for data validation that can be triggered by users or external systems.",
                            "They are for programmer errors and internal consistency checks.",
                            "Using them for input validation is a common mistake."
                        ]
                    },
                    {
                        description: "Catching AssertionError to handle logic errors",
                        codeExamples: [
                            {
                                description: "Incorrect: catching AssertionError as normal control flow",
                                code: `try:
    assert some_condition, "Condition failed"
except AssertionError:
    # Handle as if it's a normal error
    fallback()`,
                                explanations: [
                                    "Catching AssertionError and continuing is usually not recommended because an assertion failure indicates a bug.",
                                    "It may hide programming errors and make debugging harder.",
                                    "Assertions should fail loudly, not be caught."
                                ]
                            },
                            {
                                description: "Corrected: let assertions propagate; fix the underlying bug",
                                code: `# Instead of catching, ensure the condition is correct
if not some_condition:
    # Explicitly handle the condition with proper error
    raise ValueError("some_condition must be true")
# Or fix the code so that some_condition is always true`,
                                explanations: [
                                    "If the condition can be false in normal operation, use if/raise with an appropriate exception.",
                                    "If it's an invariant, assert is fine, but should not be caught.",
                                    "Catching AssertionError only makes sense in rare cases like testing frameworks that expect certain assertion failures."
                                ]
                            }
                        ],
                        explanations: [
                            "Catching AssertionError often masks real bugs.",
                            "Let assertions fail to expose problems early.",
                            "Use exceptions for conditions that may occur during normal operation."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Python Official Documentation - The assert statement - https://docs.python.org/3/reference/simple_stmts.html#the-assert-statement",
                    "Python Official Documentation - Assertions - https://docs.python.org/3/reference/simple_stmts.html#assert",
                    "Python Official Documentation - Command line and environment (for -O flag) - https://docs.python.org/3/using/cmdline.html#cmdoption-O"
                ]
            }
        ]
    }
]