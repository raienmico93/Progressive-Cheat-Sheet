import { type Components } from "../../../../components/Documentation"

export const JavaExceptionHandling: Components[] = [
    {
        title: "Java Exception Handling",
        definitions: [
            "Core Definition: Java Exception Handling is the mechanism used to detect, propagate, catch, handle, and communicate exceptional conditions that occur during program execution.",
            "Technical Definition: Java exception handling is integrated into the language through Throwable objects, throw statements, try statements, catch clauses, finally blocks, throws declarations, and compile-time checking of checked exceptions. At run time, an exception causes abrupt completion and control is transferred to an applicable dynamically enclosing catch clause; if none exists, the current thread terminates after applicable finally clauses execute.",
            "Beginner-Friendly Explanation: Exception handling lets a Java program respond to problems such as invalid input, missing files, division by zero, or failed network operations without necessarily terminating unexpectedly."
        ],
    },

    {
        title: "1. Throwable Hierarchy and Exception Categories",
        definitions: [
            "Core Definition: The Throwable hierarchy is the inheritance structure through which Java represents objects that can be thrown and caught.",
            "Technical Definition: Throwable is the superclass of all errors and exceptions in Java. Its principal direct subclasses are Error and Exception. Exceptions not descended from RuntimeException and Errors are checked for compile-time exception requirements; RuntimeException and Error subclasses are unchecked.",
            "Beginner-Friendly Explanation: Java organizes problems into a family tree. Some problems are application-level exceptions that programs commonly handle, while others represent serious JVM or system failures."
        ],
        lists: [
            {
                title: "1.1 Throwable",
                definitions: [
                    "Core Definition: Throwable is the root class for objects that Java can throw or catch.",
                    "Technical Definition: Only Throwable instances or instances of its subclasses can be thrown by the JVM or by a throw statement, and Throwable provides common state and operations such as messages, causes, stack traces, and suppressed exceptions.",
                    "Beginner-Friendly Explanation: Throwable is the top-level Java type for things that can represent an exceptional condition."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Inspecting a Throwable",
                            code: `public class Main {
    public static void main(String[] args) {
        try {
            throw new IllegalArgumentException("Invalid age");
        } catch (Throwable error) {
            System.out.println(error.getClass().getSimpleName());
            System.out.println(error.getMessage());
        }
    }
}`,
                            explanations: [
                                "IllegalArgumentException is a subclass of RuntimeException, which is a subclass of Exception and ultimately Throwable.",
                                "The catch parameter uses Throwable, so it can catch this exception.",
                                "getClass() identifies the actual runtime class.",
                                "getMessage() returns the exception's detail message."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Inspect exception metadata",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    public static void main(String[] args) {
        try {
            throw new Exception("Database unavailable");
        } catch (Throwable error) {
            System.out.println(error.getClass().getName());
            System.out.println(error.getMessage());
        }
    }
}`,
                                explanations: [
                                    "new Exception(...) creates a Throwable object.",
                                    "The object is explicitly thrown with throw.",
                                    "The catch block receives the same exception object.",
                                    "The type name and detail message are then retrieved."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `java.lang.Exception
Database unavailable`,
                            explanations: [
                                "The first line identifies the runtime class.",
                                "The second line is the message supplied to the constructor."
                            ]
                        },
                        explanations: [
                            "Throwable objects can transport structured failure information instead of requiring callers to interpret sentinel return values."
                        ]
                    }
                ],
                commonCases: [
                    "Catching a specific Exception subclass.",
                    "Reading exception messages for diagnostics.",
                    "Reading causes when one exception wraps another.",
                    "Printing stack traces during debugging."
                ]
            },

            {
                title: "1.2 Exception",
                definitions: [
                    "Core Definition: Exception represents conditions that an application may reasonably want to catch.",
                    "Technical Definition: Exception extends Throwable. Exception subclasses other than RuntimeException subclasses are checked exceptions and participate in compile-time exception checking.",
                    "Beginner-Friendly Explanation: Exception usually represents a problem an application can potentially anticipate and handle."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic checked exception",
                            code: `static void loadData() throws Exception {
    throw new Exception("Data could not be loaded");
}`,
                            explanations: [
                                "The method explicitly declares that it may throw Exception.",
                                "Exception is checked because it is not a RuntimeException subclass.",
                                "The caller must handle or further declare the checked exception."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Custom checked exception usage",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static void validateFile(boolean exists) throws Exception {
        if (!exists) {
            throw new Exception("File does not exist");
        }
    }

    public static void main(String[] args) {
        try {
            validateFile(false);
        } catch (Exception error) {
            System.out.println(error.getMessage());
        }
    }
}`,
                                explanations: [
                                    "validateFile declares a checked exception.",
                                    "The exception is explicitly thrown when exists is false.",
                                    "main handles the exception with catch.",
                                    "The message is printed instead of allowing the exception to propagate uncaught."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `File does not exist`,
                            explanations: [
                                "The validation condition is false, so the method throws the Exception.",
                                "The catch block receives it and prints its message."
                            ]
                        },
                        explanations: [
                            "Checked exceptions are appropriate when callers have a meaningful opportunity to respond to the failure."
                        ]
                    }
                ],
                commonCases: [
                    "IOException.",
                    "SQLException.",
                    "ReflectiveOperationException.",
                    "Application-specific recoverable failures."
                ]
            },

            {
                title: "1.3 RuntimeException and Unchecked Exceptions",
                definitions: [
                    "Core Definition: RuntimeException is the superclass of exceptions that commonly indicate programming or input-related failures detected during normal JVM operation.",
                    "Technical Definition: RuntimeException and its subclasses are unchecked exceptions and do not need to be declared in a throws clause solely because they can propagate beyond a method boundary.",
                    "Beginner-Friendly Explanation: Runtime exceptions are problems Java does not require you to declare or catch, such as using null incorrectly or accessing an invalid array position."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "ArithmeticException",
                            code: `public class Main {
    public static void main(String[] args) {
        try {
            int result = 10 / 0;
            System.out.println(result);
        } catch (ArithmeticException error) {
            System.out.println("Cannot divide by zero.");
        }
    }
}`,
                            explanations: [
                                "Integer division by zero causes ArithmeticException.",
                                "ArithmeticException is a RuntimeException subclass.",
                                "The exception is caught specifically rather than with a broad Throwable handler."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Handle an invalid arithmetic operation",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    public static void main(String[] args) {
        try {
            int result = 100 / 0;
            System.out.println(result);
        } catch (ArithmeticException error) {
            System.out.println(error.getMessage());
        }
    }
}`,
                                explanations: [
                                    "The division operation cannot produce an integer result when the divisor is zero.",
                                    "The JVM throws ArithmeticException.",
                                    "The catch clause handles that exact exception type."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `/ by zero`,
                            explanations: [
                                "The Java runtime provides the ArithmeticException detail message / by zero."
                            ]
                        },
                        explanations: [
                            "The exact wording of exception messages should not generally be treated as a stable application protocol; exception types and application-defined messages are more reliable design elements."
                        ]
                    }
                ],
                commonCases: [
                    "ArithmeticException.",
                    "NullPointerException.",
                    "ArrayIndexOutOfBoundsException.",
                    "IllegalArgumentException.",
                    "IllegalStateException.",
                    "ClassCastException."
                ]
            },

            {
                title: "1.4 Error",
                definitions: [
                    "Core Definition: Error represents serious problems that commonly indicate conditions an application should not normally attempt to recover from.",
                    "Technical Definition: Error extends Throwable and is unchecked for compile-time exception checking. Typical examples include OutOfMemoryError and StackOverflowError.",
                    "Beginner-Friendly Explanation: Errors generally represent severe JVM or environmental failures rather than ordinary application situations."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Understanding Error without handling it",
                            code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Application started.");
        System.out.println("Errors are generally not handled as ordinary application exceptions.");
    }
}`,
                            explanations: [
                                "The example intentionally does not manufacture an Error.",
                                "Most application code should focus on expected Exception conditions instead of attempting blanket recovery from Error.",
                                "Some infrastructure-level code may log, isolate, or perform specialized handling for particular Errors."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Distinguishing Error from Exception",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    public static void main(String[] args) {
        Class<?> type = OutOfMemoryError.class;

        System.out.println(type.getSuperclass().getSimpleName());
        System.out.println(Error.class.isAssignableFrom(type));
    }
}`,
                                explanations: [
                                    "OutOfMemoryError extends Error.",
                                    "The program inspects the class hierarchy without actually causing an out-of-memory condition.",
                                    "isAssignableFrom confirms that the type belongs to the Error hierarchy."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Error\ntrue`,
                            explanations: [
                                "The immediate superclass is Error.",
                                "OutOfMemoryError is assignable to Error."
                            ]
                        },
                        explanations: [
                            "Using class metadata allows hierarchy demonstrations without intentionally triggering dangerous runtime conditions."
                        ]
                    }
                ],
                commonCases: [
                    "OutOfMemoryError.",
                    "StackOverflowError.",
                    "NoClassDefFoundError and other LinkageError subclasses.",
                    "VirtualMachineError subclasses."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Catching Throwable instead of the appropriate specific exception",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `try {
    int value = Integer.parseInt("abc");
} catch (Throwable error) {
    System.out.println("Something went wrong");
}`,
                                explanations: [
                                    "The handler is unnecessarily broad.",
                                    "It can catch Errors and other conditions that should usually not be swallowed at this application level.",
                                    "It provides little information about the failure category."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `try {
    int value = Integer.parseInt("abc");
} catch (NumberFormatException error) {
    System.out.println("Invalid integer input.");
}`,
                                explanations: [
                                    "The catch clause targets the precise failure type expected from parseInt.",
                                    "The handler communicates the actual problem more clearly.",
                                    "Unrelated Errors are not accidentally treated as ordinary input failures."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Start with the most specific exception type that represents the operation's documented failure mode.",
                            "Use a broader type only when the calling layer genuinely needs to handle multiple related failure types in one policy."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, Chapter 11 - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-11.html",
                    "Java SE 26 Throwable API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Throwable.html",
                    "Java SE 26 Exception API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Exception.html",
                    "Java SE 26 RuntimeException API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/RuntimeException.html",
                    "Java SE 26 Error API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Error.html"
                ]
            }
        ]
    },

    {
        title: "2. try-catch Statements",
        definitions: [
            "Core Definition: A try-catch statement encloses code that may throw an exception and defines one or more handlers for applicable exception types.",
            "Technical Definition: When an exception is thrown, Java searches for the nearest dynamically enclosing catch clause whose catchable exception type matches the thrown object's runtime class or a superclass of that class.",
            "Beginner-Friendly Explanation: Put risky code inside try, then use catch to decide what the program should do when a specific problem occurs."
        ],
        lists: [
            {
                title: "2.1 try Block",
                definitions: [
                    "Core Definition: A try block contains statements or expressions for which exception handling is being established.",
                    "Technical Definition: A try statement establishes exceptional control-flow semantics for its try block and associated catch or finally clauses.",
                    "Beginner-Friendly Explanation: try marks the section where something may go wrong and where Java should begin looking for a handler."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic try-catch structure",
                            code: `try {
    // Statements that may throw an exception
} catch (ExceptionType error) {
    // Exception-handling code
}`,
                            explanations: [
                                "The try block contains potentially exceptional operations.",
                                "The catch parameter declares the type being handled.",
                                "The catch block executes only when a matching exception is thrown."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Handle invalid numeric conversion",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    public static void main(String[] args) {
        try {
            int number = Integer.parseInt("abc");
            System.out.println(number);
        } catch (NumberFormatException error) {
            System.out.println("Invalid number.");
        }

        System.out.println("Program continues.");
    }
}`,
                                explanations: [
                                    "parseInt fails before number receives a valid result.",
                                    "NumberFormatException transfers control to the catch block.",
                                    "The print statement after parseInt inside try is skipped.",
                                    "Execution continues after the completed try-catch statement."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Invalid number.
Program continues.`,
                            explanations: [
                                "The exception is caught and handled.",
                                "The program then continues after the try-catch statement."
                            ]
                        },
                        explanations: [
                            "Java exception handling is non-resuming: the failing operation itself is not retried automatically after the catch block."
                        ]
                    }
                ],
                commonCases: [
                    "Parsing input.",
                    "Reading files.",
                    "Database operations.",
                    "Network calls.",
                    "Reflection.",
                    "Explicit application-level validation."
                ]
            },

            {
                title: "2.2 catch Clause",
                definitions: [
                    "Core Definition: A catch clause specifies an exception type and the statements to execute when a matching exception is transferred to it.",
                    "Technical Definition: A catch clause can catch an exception if its catchable exception type is the class of the thrown object or a superclass of that class.",
                    "Beginner-Friendly Explanation: catch is the part that says what to do when a particular kind of exception happens."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Catch a specific exception",
                            code: `try {
    Integer.parseInt("abc");
} catch (NumberFormatException error) {
    System.out.println("Input is not an integer.");
}`,
                            explanations: [
                                "NumberFormatException is the declared catch type.",
                                "The variable error references the thrown exception.",
                                "The catch block runs when the conversion fails."
                            ]
                        },
                        {
                            description: "Multiple catch clauses",
                            code: `try {
    // Code that may throw different exception types
} catch (NumberFormatException error) {
    // Handle invalid numeric format
} catch (IllegalArgumentException error) {
    // Handle another argument-related failure
}`,
                            explanations: [
                                "Catch clauses are considered in order.",
                                "A broader catch type placed before a narrower subtype can make the narrower catch unreachable.",
                                "The most specific applicable handler should normally appear first."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Specific exception handling",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    public static void main(String[] args) {
        try {
            int number = Integer.parseInt("100x");
            System.out.println(number);
        } catch (NumberFormatException error) {
            System.out.println("Please enter a valid integer.");
        }
    }
}`,
                                explanations: [
                                    "The input contains an invalid character.",
                                    "parseInt throws NumberFormatException.",
                                    "The handler converts the technical exception into an application-oriented message."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Please enter a valid integer.`,
                            explanations: [
                                "The catch block handles the conversion failure."
                            ]
                        },
                        explanations: [
                            "A useful catch block should either recover, translate the exception into an appropriate abstraction, record diagnostic context, or communicate a meaningful failure."
                        ]
                    }
                ],
                commonCases: [
                    "NumberFormatException handling.",
                    "IOException handling.",
                    "SQLException handling.",
                    "IllegalArgumentException handling.",
                    "Security or permission failure handling."
                ]
            },

            {
                title: "2.3 Catch Ordering and Exception Specificity",
                definitions: [
                    "Core Definition: Catch ordering determines which applicable catch handler receives a thrown exception.",
                    "Technical Definition: A catch clause for a superclass exception placed before a catch clause for its subclass makes the subclass handler unreachable.",
                    "Beginner-Friendly Explanation: Catch the most specific problem first and broader categories later."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Correct catch ordering",
                            code: `try {
    // Operation
} catch (NumberFormatException error) {
    // Specific handler
} catch (IllegalArgumentException error) {
    // Broader handler
}`,
                            explanations: [
                                "NumberFormatException is a subclass of IllegalArgumentException.",
                                "The specific subclass is therefore placed first.",
                                "The broader superclass catch remains reachable for other IllegalArgumentException values."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Specific before general",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static void process(String input) {
        try {
            if (input == null) {
                throw new NullPointerException("Input is null");
            }

            if (input.isEmpty()) {
                throw new IllegalArgumentException("Input is empty");
            }

            System.out.println(input);
        } catch (NullPointerException error) {
            System.out.println("Null input.");
        } catch (IllegalArgumentException error) {
            System.out.println(error.getMessage());
        }
    }

    public static void main(String[] args) {
        process(null);
        process("");
    }
}`,
                                explanations: [
                                    "NullPointerException is handled by its own specific catch.",
                                    "IllegalArgumentException handles the empty-string case.",
                                    "Each handler expresses a different response policy."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Null input.
Input is empty.`,
                            explanations: [
                                "The first invocation produces NullPointerException.",
                                "The second invocation produces IllegalArgumentException."
                            ]
                        },
                        explanations: [
                            "Although multiple exceptions may share a broader superclass, separate handling is appropriate when their recovery or reporting policy differs."
                        ]
                    }
                ],
                commonCases: [
                    "Subclass and superclass exception handlers.",
                    "Input-validation exception hierarchies.",
                    "Framework-specific exception hierarchies."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Unreachable catch clause",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `try {
    Integer.parseInt("abc");
} catch (IllegalArgumentException error) {
    System.out.println("Argument error");
} catch (NumberFormatException error) {
    System.out.println("Number format error");
}`,
                                explanations: [
                                    "NumberFormatException extends IllegalArgumentException.",
                                    "The first catch already catches NumberFormatException.",
                                    "The second catch is therefore unreachable."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `try {
    Integer.parseInt("abc");
} catch (NumberFormatException error) {
    System.out.println("Number format error");
} catch (IllegalArgumentException error) {
    System.out.println("Argument error");
}`,
                                explanations: [
                                    "The more specific exception comes first.",
                                    "The broader handler can still process other IllegalArgumentException values."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Inspect the inheritance hierarchy of each catch type. Move subclasses before their supertypes."
                        ]
                    },
                    {
                        description: "Empty catch block",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `try {
    Integer.parseInt("abc");
} catch (NumberFormatException error) {
    // Nothing
}`,
                                explanations: [
                                    "The exception is silently discarded.",
                                    "The caller receives no diagnostic information.",
                                    "The application may continue in an invalid or confusing state."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `try {
    Integer.parseInt("abc");
} catch (NumberFormatException error) {
    System.err.println("Invalid numeric input: " + error.getMessage());
}`,
                                explanations: [
                                    "The failure is communicated explicitly.",
                                    "The diagnostic message can aid debugging or reporting.",
                                    "In production systems, a logging framework may be preferable to direct console output."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Never assume an exception can safely be ignored. Determine whether the operation should recover, retry, report, translate, or terminate."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, Run-Time Handling of an Exception - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-11.html",
                    "Java Language Specification, The try Statement - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-14.html",
                    "Java SE 26 Throwable API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Throwable.html"
                ]
            }
        ]
    },

    {
        title: "3. finally Block",
        definitions: [
            "Core Definition: A finally block contains code intended to execute when control leaves a try statement, subject to the language's exceptional control-flow rules.",
            "Technical Definition: A finally clause is executed after the try/catch processing as specified by the JLS, including during abrupt completion such as an exception, return, break, continue, or throw, subject to cases in which normal execution cannot continue.",
            "Beginner-Friendly Explanation: finally is used for cleanup code that should run whether the operation succeeds or an exception occurs."
        ],
        lists: [
            {
                title: "3.1 finally Syntax and Execution",
                definitions: [
                    "Core Definition: finally is an optional clause of a try statement used for cleanup or guaranteed follow-up logic.",
                    "Technical Definition: A finally block executes as part of the completion semantics of the associated try statement and may itself complete normally or abruptly.",
                    "Beginner-Friendly Explanation: finally is the cleanup area after try and catch."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "try-catch-finally",
                            code: `try {
    // Risky operation
} catch (Exception error) {
    // Handle exception
} finally {
    // Cleanup or mandatory follow-up
}`,
                            explanations: [
                                "The try block performs the main operation.",
                                "The catch block handles a matching exception.",
                                "The finally block is used for cleanup or other required post-processing."
                            ]
                        },
                        {
                            description: "try-finally without catch",
                            code: `try {
    // Operation
} finally {
    // Cleanup
}`,
                            explanations: [
                                "A try statement does not necessarily need a catch if it has a finally clause.",
                                "Any exception not caught inside the construct can continue propagating after finally execution."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Cleanup with finally",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    public static void main(String[] args) {
        try {
            System.out.println("Try block");
            int value = 10 / 0;
            System.out.println(value);
        } catch (ArithmeticException error) {
            System.out.println("Catch block");
        } finally {
            System.out.println("Finally block");
        }
    }
}`,
                                explanations: [
                                    "The try block begins execution.",
                                    "Division by zero throws ArithmeticException.",
                                    "Control transfers to the catch block.",
                                    "The finally block executes afterward."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Try block
Catch block
Finally block`,
                            explanations: [
                                "The statement after the failing division is skipped.",
                                "The catch handler executes.",
                                "The finally clause then performs its follow-up operation."
                            ]
                        },
                        explanations: [
                            "finally is especially important in older resource-management patterns, although try-with-resources is generally preferable for AutoCloseable resources."
                        ]
                    }
                ],
                commonCases: [
                    "Releasing locks in legacy code.",
                    "Closing manually managed resources.",
                    "Restoring state after temporary changes.",
                    "Cleanup that should run on both success and failure."
                ]
            },

            {
                title: "3.2 Abrupt Completion in finally",
                definitions: [
                    "Core Definition: Abrupt completion occurs when control leaves a statement through mechanisms such as throw, return, break, or continue rather than normal completion.",
                    "Technical Definition: If a finally block itself completes abruptly, its reason can supersede the reason that caused control to enter finally.",
                    "Beginner-Friendly Explanation: Code inside finally can accidentally hide an earlier exception or return value."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Dangerous return from finally",
                            code: `static int calculate() {
    try {
        return 10;
    } finally {
        return 20;
    }
}`,
                            explanations: [
                                "The try block prepares to return 10.",
                                "The finally block executes before the method actually completes.",
                                "The return 20 in finally replaces the earlier return.",
                                "The method therefore returns 20."
                            ]
                        },
                        {
                            description: "Exception hidden by finally",
                            code: `static void process() {
    try {
        throw new RuntimeException("Original failure");
    } finally {
        throw new RuntimeException("Replacement failure");
    }
}`,
                            explanations: [
                                "The try block creates the original failure.",
                                "finally executes before propagation leaves the method.",
                                "The new exception from finally replaces the original one as the active failure.",
                                "This can destroy important diagnostic context."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Demonstrate return precedence",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static int getValue() {
        try {
            return 10;
        } finally {
            return 20;
        }
    }

    public static void main(String[] args) {
        System.out.println(getValue());
    }
}`,
                                explanations: [
                                    "The try block requests a return value of 10.",
                                    "finally executes before the method finishes.",
                                    "finally requests a different return value.",
                                    "The final returned value is therefore 20."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `20`,
                            explanations: [
                                "The finally return overrides the earlier return."
                            ]
                        },
                        explanations: [
                            "This code is technically valid but is a poor practice because it obscures the intended control flow."
                        ]
                    }
                ],
                commonCases: [
                    "Legacy cleanup code.",
                    "Diagnosing mysteriously missing exceptions.",
                    "Understanding method-return behavior during exception analysis."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Returning from finally",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `static int getValue() {
    try {
        return 10;
    } finally {
        return 20;
    }
}`,
                                explanations: [
                                    "The return statement in finally overrides the try return.",
                                    "This makes the actual method result surprising.",
                                    "It can also suppress an exception that should have propagated."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `static int getValue() {
    try {
        return 10;
    } finally {
        System.out.println("Cleanup");
    }
}`,
                                explanations: [
                                    "The finally block performs cleanup only.",
                                    "The original return value remains intact."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Search finally blocks for return and throw statements first when an exception or return value appears to disappear."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, The try Statement - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-14.html",
                    "Java Language Specification, Run-Time Handling of an Exception - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-11.html",
                    "Java SE 26 Throwable API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Throwable.html"
                ]
            }
        ]
    },

    {
        title: "4. throw Statement",
        definitions: [
            "Core Definition: The throw statement explicitly causes a Throwable object to be thrown.",
            "Technical Definition: throw evaluates an expression whose type must be Throwable or a subtype and causes abrupt completion that transfers control to a matching handler or propagates outward.",
            "Beginner-Friendly Explanation: throw lets your program deliberately signal that a particular condition is invalid or cannot continue normally."
        ],
        lists: [
            {
                title: "4.1 Explicitly Throwing Exceptions",
                definitions: [
                    "Core Definition: Explicit throwing means creating or obtaining an exception object and using throw to signal it.",
                    "Technical Definition: The expression following throw must produce a reference whose type is Throwable or a subtype, subject to Java's compile-time exception checking.",
                    "Beginner-Friendly Explanation: You can tell Java to raise an exception yourself when your application's rules are violated."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic throw syntax",
                            code: `if (age < 0) {
    throw new IllegalArgumentException("Age cannot be negative");
}`,
                            explanations: [
                                "The condition detects invalid input.",
                                "new IllegalArgumentException(...) creates the exception object.",
                                "throw transfers control to an applicable handler or caller."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Validate a method argument",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static int divide(int numerator, int denominator) {
        if (denominator == 0) {
            throw new IllegalArgumentException(
                "Denominator cannot be zero"
            );
        }

        return numerator / denominator;
    }

    public static void main(String[] args) {
        try {
            System.out.println(divide(10, 0));
        } catch (IllegalArgumentException error) {
            System.out.println(error.getMessage());
        }
    }
}`,
                                explanations: [
                                    "The method validates its input before division.",
                                    "The invalid condition creates an IllegalArgumentException.",
                                    "The calling code catches and reports the validation failure.",
                                    "The actual division is never executed for the invalid input."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Denominator cannot be zero`,
                            explanations: [
                                "The denominator is zero, so the explicit throw statement runs."
                            ]
                        },
                        explanations: [
                            "Explicit throwing is appropriate when the current method detects a condition for which continuing would violate its contract."
                        ]
                    }
                ],
                commonCases: [
                    "Argument validation.",
                    "State validation.",
                    "Security checks.",
                    "Domain rules.",
                    "Unsupported operations."
                ]
            },

            {
                title: "4.2 Rethrowing Exceptions",
                definitions: [
                    "Core Definition: Rethrowing means catching an exception and throwing that same exception object again.",
                    "Technical Definition: A catch block can propagate a caught Throwable using throw with the caught variable, optionally after logging, adding contextual information elsewhere, or performing local cleanup.",
                    "Beginner-Friendly Explanation: A method can notice an exception, do some local work such as logging, and then let the same exception continue upward."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Rethrow the same exception",
                            code: `try {
    performOperation();
} catch (IOException error) {
    log(error);
    throw error;
}`,
                            explanations: [
                                "The exception is caught locally.",
                                "The local code can record diagnostic context.",
                                "throw error propagates the same exception."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Rethrow after local diagnostic work",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.io.IOException;

public class Main {
    static void load() throws IOException {
        try {
            throw new IOException("Disk read failed");
        } catch (IOException error) {
            System.out.println("Logging locally: " + error.getMessage());
            throw error;
        }
    }

    public static void main(String[] args) {
        try {
            load();
        } catch (IOException error) {
            System.out.println("Handled by caller: " + error.getMessage());
        }
    }
}`,
                                explanations: [
                                    "load catches the IOException for local diagnostic work.",
                                    "The same exception is rethrown.",
                                    "main becomes the final handler.",
                                    "The exception message remains unchanged."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Logging locally: Disk read failed
Handled by caller: Disk read failed`,
                            explanations: [
                                "The first line is produced by the local catch block.",
                                "The second line is produced by the caller that ultimately handles the exception."
                            ]
                        },
                        explanations: [
                            "Exception propagation allows lower-level methods to add local context while higher-level code decides the user-facing or transaction-level response."
                        ]
                    }
                ],
                commonCases: [
                    "Logging infrastructure.",
                    "Transaction boundaries.",
                    "Service-layer propagation.",
                    "Library code that cannot meaningfully recover."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Throwing the wrong exception for a validation failure",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `if (age < 0) {
    throw new NullPointerException("Invalid age");
}`,
                                explanations: [
                                    "NullPointerException represents null-related misuse, not negative numeric input.",
                                    "The exception type communicates misleading semantics."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `if (age < 0) {
    throw new IllegalArgumentException(
        "Age cannot be negative"
    );
}`,
                                explanations: [
                                    "IllegalArgumentException accurately represents an invalid method argument.",
                                    "The message identifies the violated constraint."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Check whether the selected exception type accurately describes the semantic reason for failure rather than merely being an available RuntimeException."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, The throw Statement - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-14.html",
                    "Java SE 26 IllegalArgumentException API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/IllegalArgumentException.html",
                    "Java SE 26 Throwable API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Throwable.html"
                ]
            }
        ]
    },

    {
        title: "5. throws Clause and Checked Exception Handling",
        definitions: [
            "Core Definition: A throws clause declares exception types that a method or constructor may propagate to its caller.",
            "Technical Definition: Java's compile-time exception checking requires certain checked exceptions that may propagate beyond a method or constructor boundary to be caught or declared. A throws clause communicates such declarations in the method or constructor signature.",
            "Beginner-Friendly Explanation: throws tells the caller, 'this method may fail in this particular way, so you need to handle it or pass the responsibility onward.'"
        ],
        lists: [
            {
                title: "5.1 throws Declaration",
                definitions: [
                    "Core Definition: A throws clause lists exception types associated with a method or constructor's potential propagation.",
                    "Technical Definition: The throws clause is part of the method or constructor declaration and participates in compile-time checking for checked exceptions.",
                    "Beginner-Friendly Explanation: throws is a warning sign built into the method declaration that a checked exception may leave the method."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Single checked exception",
                            code: `static void readFile() throws java.io.IOException {
    // File operation
}`,
                            explanations: [
                                "IOException is declared after throws.",
                                "Callers must handle or further declare the checked exception."
                            ]
                        },
                        {
                            description: "Multiple checked exceptions",
                            code: `static void process()
        throws java.io.IOException, java.sql.SQLException {
    // Operations with two checked failure categories
}`,
                            explanations: [
                                "Multiple exception types can be listed.",
                                "The caller must satisfy the compile-time checking requirements for exceptions that can propagate."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Propagate IOException to the caller",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.io.IOException;

public class Main {
    static void loadData() throws IOException {
        throw new IOException("Unable to load data");
    }

    public static void main(String[] args) {
        try {
            loadData();
        } catch (IOException error) {
            System.out.println(error.getMessage());
        }
    }
}`,
                                explanations: [
                                    "loadData declares IOException.",
                                    "The method explicitly throws IOException.",
                                    "main satisfies the compile-time requirement by catching IOException."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Unable to load data`,
                            explanations: [
                                "The caller receives the checked exception and handles it."
                            ]
                        },
                        explanations: [
                            "throws and throw solve different problems: throws declares potential propagation, while throw actually initiates exceptional control flow."
                        ]
                    }
                ],
                commonCases: [
                    "IOException.",
                    "SQLException.",
                    "ReflectiveOperationException.",
                    "Custom checked exceptions.",
                    "Library APIs where callers can reasonably recover."
                ]
            },

            {
                title: "5.2 Catch-or-Declare Requirement",
                definitions: [
                    "Core Definition: Checked exceptions generally must be either caught or declared.",
                    "Technical Definition: Java performs compile-time exception checking to determine whether checked exceptions can propagate beyond a method or constructor boundary without being handled or declared.",
                    "Beginner-Friendly Explanation: If a method can let a checked exception escape, Java requires the method to say so unless it handles the exception itself."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Handle the exception",
                            code: `static void task() {
    try {
        throw new java.io.IOException("Failure");
    } catch (java.io.IOException error) {
        System.out.println(error.getMessage());
    }
}`,
                            explanations: [
                                "The checked IOException does not escape task.",
                                "Therefore task does not need a throws declaration solely for this exception."
                            ]
                        },
                        {
                            description: "Declare the exception",
                            code: `static void task() throws java.io.IOException {
    throw new java.io.IOException("Failure");
}`,
                            explanations: [
                                "task allows IOException to propagate.",
                                "The throws declaration satisfies the compiler's checked-exception requirement.",
                                "The caller assumes responsibility."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Two valid strategies",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.io.IOException;

public class Main {
    static void handled() {
        try {
            riskyOperation();
        } catch (IOException error) {
            System.out.println("Handled here.");
        }
    }

    static void declared() throws IOException {
        riskyOperation();
    }

    static void riskyOperation() throws IOException {
        throw new IOException("Failure");
    }

    public static void main(String[] args) {
        handled();

        try {
            declared();
        } catch (IOException error) {
            System.out.println("Handled by caller.");
        }
    }
}`,
                                explanations: [
                                    "handled() catches IOException locally.",
                                    "declared() propagates IOException using throws.",
                                    "main catches the propagated exception from declared().",
                                    "Both approaches satisfy Java's checked-exception requirements."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Handled here.
Handled by caller.`,
                            explanations: [
                                "The first exception is handled within handled().",
                                "The second exception propagates from declared() to main()."
                            ]
                        },
                        explanations: [
                            "The appropriate strategy depends on which layer has enough information to recover or make a meaningful policy decision."
                        ]
                    }
                ],
                commonCases: [
                    "File I/O.",
                    "Database operations.",
                    "Network operations.",
                    "Reflection APIs.",
                    "Application-level checked exceptions."
                ]
            },

            {
                title: "5.3 Exception Propagation Through Methods",
                definitions: [
                    "Core Definition: Exception propagation is the movement of an uncaught exception from the current method to its caller and then potentially through additional callers.",
                    "Technical Definition: If no applicable catch clause exists in the current dynamically enclosing context, abrupt completion propagates outward until a matching handler is found or the thread terminates.",
                    "Beginner-Friendly Explanation: An exception can travel upward through several method calls until some method knows what to do with it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Propagation chain",
                            code: `static void level3() throws Exception {
    throw new Exception("Failure at level 3");
}

static void level2() throws Exception {
    level3();
}

static void level1() throws Exception {
    level2();
}`,
                            explanations: [
                                "level3 creates the exception.",
                                "level2 does not catch it and therefore propagates it.",
                                "level1 likewise propagates it.",
                                "A caller outside the chain can eventually catch it."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Three-level propagation",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static void level3() throws Exception {
        throw new Exception("Database unavailable");
    }

    static void level2() throws Exception {
        level3();
    }

    static void level1() throws Exception {
        level2();
    }

    public static void main(String[] args) {
        try {
            level1();
        } catch (Exception error) {
            System.out.println(error.getMessage());
        }
    }
}`,
                                explanations: [
                                    "level3 throws the checked exception.",
                                    "level2 propagates it.",
                                    "level1 propagates it.",
                                    "main catches the exception after it travels through the call chain."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Database unavailable`,
                            explanations: [
                                "The message remains attached to the original exception during propagation."
                            ]
                        },
                        explanations: [
                            "This mechanism supports layered architecture: lower layers detect failures, while upper layers decide whether to retry, translate, report, or terminate."
                        ]
                    }
                ],
                commonCases: [
                    "Repository to service to controller propagation.",
                    "Library code to application code.",
                    "Transaction-boundary error handling.",
                    "Application-wide exception policies."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Missing checked-exception handling",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `import java.io.IOException;

static void load() {
    throw new IOException("Failure");
}`,
                                explanations: [
                                    "IOException is checked.",
                                    "The method does not catch it or declare it.",
                                    "The compiler reports an unhandled checked exception."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `import java.io.IOException;

static void load() throws IOException {
    throw new IOException("Failure");
}`,
                                explanations: [
                                    "The throws clause explicitly permits IOException to propagate.",
                                    "The caller becomes responsible for handling or declaring it."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: For every compiler error mentioning an unreported exception, either surround the operation with an appropriate catch or add an appropriate throws declaration."
                        ]
                    },
                    {
                        description: "Confusing throw and throws",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `static void load() throw IOException {
    // Invalid Java syntax
}`,
                                explanations: [
                                    "A method declaration uses throws, not throw.",
                                    "throw is a statement used inside executable code."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `static void load() throws IOException {
    throw new IOException("Failure");
}`,
                                explanations: [
                                    "throws declares the exception type.",
                                    "throw creates the actual exceptional control transfer."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Remember: throws belongs in declarations; throw belongs in executable statements."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, Compile-Time Checking of Exceptions - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-11.html",
                    "Java Language Specification, Run-Time Handling of an Exception - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-11.html",
                    "Java SE 26 IOException API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/io/IOException.html"
                ]
            }
        ]
    },

    {
        title: "6. Multiple Catch and Multi-Catch",
        definitions: [
            "Core Definition: Java supports multiple catch clauses and multi-catch clauses for handling several exception types.",
            "Technical Definition: Multiple catch clauses provide different handlers for different types, while a multi-catch clause uses one parameter with alternatives separated by | when the handling policy is the same.",
            "Beginner-Friendly Explanation: You can either give different problems different handlers or handle several related problems with one common block."
        ],
        lists: [
            {
                title: "6.1 Multiple Catch Clauses",
                definitions: [
                    "Core Definition: Multiple catch clauses attach several handlers to one try statement.",
                    "Technical Definition: Each catch clause specifies its own exception type and handler, and the first applicable handler is selected according to the exception matching and ordering rules.",
                    "Beginner-Friendly Explanation: Different types of failures can have different recovery logic."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Multiple handlers",
                            code: `try {
    // Risky operation
} catch (java.io.IOException error) {
    // I/O-specific handling
} catch (NumberFormatException error) {
    // Parsing-specific handling
}`,
                            explanations: [
                                "Each handler is associated with one exception type.",
                                "Only one applicable catch block handles a given thrown exception in this try statement."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Different handlers for different problems",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.io.IOException;

public class Main {
    static void process(int mode)
            throws IOException {

        if (mode == 1) {
            throw new IOException("File problem");
        }

        if (mode == 2) {
            throw new NumberFormatException("Parsing problem");
        }
    }

    public static void main(String[] args) {
        try {
            process(2);
        } catch (IOException error) {
            System.out.println("I/O: " + error.getMessage());
        } catch (NumberFormatException error) {
            System.out.println("Parsing: " + error.getMessage());
        }
    }
}`,
                                explanations: [
                                    "The method may produce either IOException or NumberFormatException.",
                                    "The invocation uses mode 2, so NumberFormatException is thrown.",
                                    "The corresponding catch handler executes."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Parsing: Parsing problem`,
                            explanations: [
                                "Only the NumberFormatException handler applies to the thrown object."
                            ]
                        },
                        explanations: [
                            "Multiple catches are appropriate when different exception categories genuinely require different recovery or reporting policies."
                        ]
                    }
                ],
                commonCases: [
                    "File and parsing operations.",
                    "Database and validation operations.",
                    "Framework APIs with multiple documented failure types."
                ]
            },

            {
                title: "6.2 Multi-Catch with |",
                definitions: [
                    "Core Definition: Multi-catch allows one catch block to handle multiple alternative exception types.",
                    "Technical Definition: A multi-catch parameter has alternatives separated by | and represents a union of exception alternatives subject to Java's restrictions on related types.",
                    "Beginner-Friendly Explanation: If several different exceptions need exactly the same response, you can write one catch block for all of them."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Multi-catch syntax",
                            code: `try {
    // Risky code
} catch (IOException | NumberFormatException error) {
    System.out.println("Operation failed.");
}`,
                            explanations: [
                                "The | operator lists alternative exception types.",
                                "Both exception types use the same handler.",
                                "The catch variable is implicitly final and cannot be assigned a new value."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "One handler for two independent failures",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.io.IOException;

public class Main {
    static void validate(boolean invalid)
            throws IOException {

        if (invalid) {
            throw new IOException("Failure");
        }

        System.out.println("Success");
    }

    public static void main(String[] args) {
        try {
            validate(true);
        } catch (IOException | IllegalArgumentException error) {
            System.out.println("Handled: " + error.getMessage());
        }
    }
}`,
                                explanations: [
                                    "IOException and IllegalArgumentException are listed as alternative types.",
                                    "The same handler processes either failure.",
                                    "The exception can still be queried for common Throwable methods."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Handled: Failure`,
                            explanations: [
                                "The thrown IOException matches one of the alternatives."
                            ]
                        },
                        explanations: [
                            "Multi-catch is useful when different exception classes share one operational response."
                        ]
                    }
                ],
                commonCases: [
                    "Multiple parsing or validation failures.",
                    "Operations with several interchangeable checked exceptions.",
                    "Libraries where several failure types need one logging or cleanup policy."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Invalid related types in multi-catch",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `try {
    // ...
} catch (Exception | IOException error) {
    // Invalid because IOException is a subtype of Exception.
}`,
                                explanations: [
                                    "IOException is already included by Exception.",
                                    "The alternatives are therefore not independent for multi-catch purposes."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `try {
    // ...
} catch (IOException | SQLException error) {
    System.out.println("Recoverable database/file failure.");
}`,
                                explanations: [
                                    "IOException and SQLException represent separate exception classes.",
                                    "A single handler can legitimately represent the common policy."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Check whether one alternative is a subtype of another before using multi-catch."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, The try Statement - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-14.html",
                    "Java Language Specification, Exception Checking - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-11.html"
                ]
            }
        ]
    },

    {
        title: "7. Try-with-Resources",
        definitions: [
            "Core Definition: Try-with-resources is a Java construct for automatically closing resources that implement AutoCloseable.",
            "Technical Definition: A try-with-resources statement declares resources whose close methods are automatically invoked when execution leaves the resource-management construct, including when exceptions occur.",
            "Beginner-Friendly Explanation: Instead of remembering to close files or other resources manually, Java closes them automatically when the try block finishes."
        ],
        lists: [
            {
                title: "7.1 AutoCloseable and Resource Declaration",
                definitions: [
                    "Core Definition: AutoCloseable is the interface whose close() method defines the standard resource-release mechanism used by try-with-resources.",
                    "Technical Definition: A resource specification in a try-with-resources statement must refer to a variable or declaration of a type that is AutoCloseable-compatible, and resources are closed automatically according to the construct's closure semantics.",
                    "Beginner-Friendly Explanation: A resource is something like a file or stream that knows how to close itself."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic try-with-resources syntax",
                            code: `try (var resource = createResource()) {
    useResource(resource);
} catch (Exception error) {
    handle(error);
}`,
                            explanations: [
                                "The resource is declared inside the parentheses.",
                                "The resource must implement AutoCloseable or a compatible subtype.",
                                "Java closes the resource automatically when the try statement completes."
                            ]
                        },
                        {
                            description: "Multiple resources",
                            code: `try (
    var first = createFirst();
    var second = createSecond()
) {
    useResources(first, second);
}`,
                            explanations: [
                                "Multiple resources can be declared.",
                                "They are closed automatically in reverse order of initialization."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Read a text file safely",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class Main {
    public static void main(String[] args) {
        try (BufferedReader reader =
                     new BufferedReader(
                         new FileReader("data.txt"))) {

            System.out.println(reader.readLine());

        } catch (IOException error) {
            System.out.println("I/O error: " + error.getMessage());
        }
    }
}`,
                                explanations: [
                                    "BufferedReader implements Closeable, which extends AutoCloseable.",
                                    "The reader is automatically closed when the try statement finishes.",
                                    "IOException can occur during construction, reading, or closing.",
                                    "The catch block handles the I/O failure."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `First line of the file`,
                            explanations: [
                                "The exact output depends on the contents of data.txt.",
                                "The example assumes its first line is First line of the file.",
                                "If the file is missing or another I/O failure occurs, the catch block prints an error message instead."
                            ]
                        },
                        explanations: [
                            "For file streams and similar resources, try-with-resources is normally preferable to manual finally-based closing."
                        ]
                    }
                ],
                commonCases: [
                    "Files and streams.",
                    "Database connections, statements, and result sets.",
                    "Sockets and network resources.",
                    "Buffered readers and writers.",
                    "Custom application resources implementing AutoCloseable."
                ]
            },

            {
                title: "7.2 Automatic Closing Order",
                definitions: [
                    "Core Definition: Try-with-resources closes declared resources automatically in the reverse order in which they were initialized.",
                    "Technical Definition: If resources are initialized as R1, R2, and R3, successful initialization is followed by closure in the order R3, R2, R1.",
                    "Beginner-Friendly Explanation: The last resource you open is the first one Java closes."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Closure order",
                            code: `try (
    Resource first = new Resource("First");
    Resource second = new Resource("Second")
) {
    System.out.println("Using resources");
}`,
                            explanations: [
                                "first is initialized before second.",
                                "second is closed before first.",
                                "This reverse-order policy is useful when the second resource depends on the first."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Demonstrate closure order",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static class Resource implements AutoCloseable {
        private final String name;

        Resource(String name) {
            this.name = name;
            System.out.println("Open " + name);
        }

        @Override
        public void close() {
            System.out.println("Close " + name);
        }
    }

    public static void main(String[] args) {
        try (
            Resource first = new Resource("First");
            Resource second = new Resource("Second")
        ) {
            System.out.println("Use");
        }
    }
}`,
                                explanations: [
                                    "First is opened before Second.",
                                    "The body prints Use.",
                                    "Second closes first because resources are closed in reverse initialization order.",
                                    "First closes last."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Open First
Open Second
Use
Close Second
Close First`,
                            explanations: [
                                "The order reflects left-to-right creation and right-to-left closing."
                            ]
                        },
                        explanations: [
                            "Reverse closure order preserves the conventional nested-resource dependency model."
                        ]
                    }
                ],
                commonCases: [
                    "Nested streams.",
                    "Database resource stacks.",
                    "Reader/writer combinations.",
                    "Custom resource hierarchies."
                ]
            },

            {
                title: "7.3 Suppressed Exceptions",
                definitions: [
                    "Core Definition: A suppressed exception is an exception retained by Java when another exception is already the primary exception during try-with-resources cleanup.",
                    "Technical Definition: When a primary exception is thrown from the try body and closing a resource also throws, the close-time exception can be attached to the primary exception through Throwable's suppressed-exception mechanism.",
                    "Beginner-Friendly Explanation: If the main operation fails and closing the resource also fails, Java keeps the cleanup failure instead of simply losing it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Access suppressed exceptions",
                            code: `try (AutoCloseable resource = createResource()) {
    // Main failure
} catch (Exception error) {
    for (Throwable suppressed : error.getSuppressed()) {
        System.out.println(suppressed.getMessage());
    }
}`,
                            explanations: [
                                "getSuppressed() returns secondary exceptions associated with the primary Throwable.",
                                "The method is especially relevant to try-with-resources."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Observe a suppressed close exception",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static class BrokenResource implements AutoCloseable {
        @Override
        public void close() {
            throw new RuntimeException("Close failed");
        }
    }

    public static void main(String[] args) {
        try (BrokenResource resource = new BrokenResource()) {
            throw new RuntimeException("Main operation failed");
        } catch (RuntimeException error) {
            System.out.println(error.getMessage());

            for (Throwable suppressed : error.getSuppressed()) {
                System.out.println(suppressed.getMessage());
            }
        }
    }
}`,
                                explanations: [
                                    "The try body throws the primary RuntimeException.",
                                    "close() then throws another RuntimeException.",
                                    "The close exception is attached as a suppressed exception.",
                                    "The primary exception is printed first."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Main operation failed
Close failed`,
                            explanations: [
                                "The first line identifies the primary failure.",
                                "The second line is the suppressed cleanup failure."
                            ]
                        },
                        explanations: [
                            "Suppressed exceptions are a major advantage of try-with-resources compared with simplistic manual cleanup patterns that may overwrite the original exception."
                        ]
                    }
                ],
                commonCases: [
                    "Resource close failures.",
                    "I/O cleanup diagnostics.",
                    "Database resource cleanup.",
                    "Custom AutoCloseable components."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Manual close that hides the original failure",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Resource resource = new Resource();

try {
    use(resource);
} finally {
    resource.close();
}`,
                                explanations: [
                                    "If both use(resource) and close() fail, the cleanup failure can replace the original failure.",
                                    "The code also contains more resource-management complexity."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `try (Resource resource = new Resource()) {
    use(resource);
}`,
                                explanations: [
                                    "try-with-resources automatically closes the resource.",
                                    "Cleanup failures can be represented as suppressed exceptions.",
                                    "The primary exception can be preserved."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: When managing AutoCloseable resources, first consider replacing manual cleanup with try-with-resources."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, The try Statement - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-14.html",
                    "Java SE 26 AutoCloseable API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/AutoCloseable.html",
                    "Java SE 26 Closeable API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/io/Closeable.html",
                    "Java SE 26 Throwable API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Throwable.html"
                ]
            }
        ]
    },

    {
        title: "8. Custom Exceptions",
        definitions: [
            "Core Definition: A custom exception is a user-defined exception class representing a failure condition specific to an application or domain.",
            "Technical Definition: Custom exceptions are subclasses of Exception, RuntimeException, or another appropriate Throwable descendant, with constructors and state designed to communicate domain-specific failure information.",
            "Beginner-Friendly Explanation: When Java's built-in exception types do not clearly describe your business rule or application problem, you can create your own exception type."
        ],
        lists: [
            {
                title: "8.1 Custom Checked Exceptions",
                definitions: [
                    "Core Definition: A custom checked exception is a user-defined exception that extends Exception but not RuntimeException.",
                    "Technical Definition: Such an exception participates in Java's compile-time checked-exception rules and generally must be caught or declared when it can propagate beyond a method boundary.",
                    "Beginner-Friendly Explanation: A custom checked exception tells callers that a domain failure is something they should consciously account for."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Custom checked exception class",
                            code: `class InsufficientBalanceException extends Exception {
    public InsufficientBalanceException(String message) {
        super(message);
    }
}`,
                            explanations: [
                                "The class extends Exception, making it checked.",
                                "The constructor passes the message to Throwable through super."
                            ]
                        },
                        {
                            description: "Using the custom exception",
                            code: `static void withdraw(double balance, double amount)
        throws InsufficientBalanceException {

    if (amount > balance) {
        throw new InsufficientBalanceException(
            "Insufficient balance"
        );
    }
}`,
                            explanations: [
                                "The method explicitly declares the custom checked exception.",
                                "The application rule is represented by a domain-specific type."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Banking domain validation",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static class InsufficientBalanceException
            extends Exception {

        InsufficientBalanceException(String message) {
            super(message);
        }
    }

    static void withdraw(double balance, double amount)
            throws InsufficientBalanceException {

        if (amount > balance) {
            throw new InsufficientBalanceException(
                "Insufficient balance"
            );
        }

        System.out.println("Withdrawal approved.");
    }

    public static void main(String[] args) {
        try {
            withdraw(100.00, 150.00);
        } catch (InsufficientBalanceException error) {
            System.out.println(error.getMessage());
        }
    }
}`,
                                explanations: [
                                    "InsufficientBalanceException represents a domain-specific failure.",
                                    "The method throws it when the requested amount exceeds the balance.",
                                    "main catches the domain exception explicitly."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Insufficient balance`,
                            explanations: [
                                "The requested withdrawal exceeds the available balance."
                            ]
                        },
                        explanations: [
                            "A domain-specific exception communicates more precise intent than a generic Exception."
                        ]
                    }
                ],
                commonCases: [
                    "Business-rule failures.",
                    "Domain validation.",
                    "Authorization-policy failures.",
                    "Workflow state violations that callers should explicitly handle."
                ]
            },

            {
                title: "8.2 Custom Unchecked Exceptions",
                definitions: [
                    "Core Definition: A custom unchecked exception extends RuntimeException or another unchecked exception type.",
                    "Technical Definition: Custom RuntimeException subclasses are not subject to the mandatory checked catch-or-declare requirement.",
                    "Beginner-Friendly Explanation: Your application can define its own runtime problem type when the failure usually indicates invalid state, invalid arguments, or a programming contract violation."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Custom unchecked exception",
                            code: `class InvalidOrderStateException
        extends RuntimeException {

    public InvalidOrderStateException(String message) {
        super(message);
    }
}`,
                            explanations: [
                                "The class extends RuntimeException.",
                                "It is therefore unchecked.",
                                "Callers are not required to declare or catch it merely because it can propagate."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Order-state validation",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static class InvalidOrderStateException
            extends RuntimeException {

        InvalidOrderStateException(String message) {
            super(message);
        }
    }

    static void shipOrder(String state) {
        if (!"PAID".equals(state)) {
            throw new InvalidOrderStateException(
                "Order must be paid before shipping"
            );
        }

        System.out.println("Order shipped.");
    }

    public static void main(String[] args) {
        try {
            shipOrder("PENDING");
        } catch (InvalidOrderStateException error) {
            System.out.println(error.getMessage());
        }
    }
}`,
                                explanations: [
                                    "The method enforces a domain state invariant.",
                                    "A RuntimeException subclass communicates the problem.",
                                    "The example catches the exception explicitly to demonstrate its behavior."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Order must be paid before shipping`,
                            explanations: [
                                "The order is PENDING rather than PAID, so shipment is rejected."
                            ]
                        },
                        explanations: [
                            "Unchecked custom exceptions are often appropriate for invalid state or contract violations that indicate a caller or program logic problem."
                        ]
                    }
                ],
                commonCases: [
                    "Invalid state.",
                    "Invalid argument combinations.",
                    "Domain invariant violations.",
                    "Application-layer programming contract failures."
                ]
            },

            {
                title: "8.3 Exception Constructors and Cause Support",
                definitions: [
                    "Core Definition: Exception constructors define how custom exceptions receive messages and causes.",
                    "Technical Definition: A custom exception can expose constructors corresponding to Throwable's message, cause, and message-plus-cause constructor patterns.",
                    "Beginner-Friendly Explanation: A custom exception can carry both a readable explanation and the original underlying problem."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Message and cause constructors",
                            code: `class DataAccessException extends RuntimeException {
    DataAccessException(String message) {
        super(message);
    }

    DataAccessException(String message, Throwable cause) {
        super(message, cause);
    }
}`,
                            explanations: [
                                "The first constructor stores a message.",
                                "The second constructor stores both a message and an underlying cause.",
                                "Exception chaining preserves the lower-level failure while exposing a higher-level abstraction."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Translate a low-level exception into a domain-level exception",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static class DataAccessException
            extends RuntimeException {

        DataAccessException(String message, Throwable cause) {
            super(message, cause);
        }
    }

    static void loadData() {
        try {
            throw new java.io.IOException("Disk failure");
        } catch (java.io.IOException error) {
            throw new DataAccessException(
                "Unable to load application data",
                error
            );
        }
    }

    public static void main(String[] args) {
        try {
            loadData();
        } catch (DataAccessException error) {
            System.out.println(error.getMessage());
            System.out.println(error.getCause().getMessage());
        }
    }
}`,
                                explanations: [
                                    "IOException represents a lower-level I/O problem.",
                                    "The application translates it into DataAccessException.",
                                    "The original IOException is preserved as the cause.",
                                    "The caller can handle the higher-level abstraction while retaining the root diagnostic cause."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Unable to load application data
Disk failure`,
                            explanations: [
                                "The first line is the high-level application message.",
                                "The second line demonstrates access to the original cause."
                            ]
                        },
                        explanations: [
                            "Exception chaining is particularly valuable when crossing architectural boundaries such as infrastructure, service, and application layers."
                        ]
                    }
                ],
                commonCases: [
                    "Data-access abstraction.",
                    "Service-layer translation.",
                    "Library wrapper exceptions.",
                    "Infrastructure-to-domain exception translation."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Discarding the original cause",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `catch (java.io.IOException error) {
    throw new DataAccessException(
        "Unable to load data"
    );
}`,
                                explanations: [
                                    "The original IOException is discarded.",
                                    "The resulting exception loses important diagnostic information."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `catch (java.io.IOException error) {
    throw new DataAccessException(
        "Unable to load data",
        error
    );
}`,
                                explanations: [
                                    "The original exception is supplied as the cause.",
                                    "The higher-level exception preserves the underlying failure chain."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Whenever an exception is translated into another exception type, check whether the original Throwable is passed as the cause."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 Exception API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Exception.html",
                    "Java SE 26 RuntimeException API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/RuntimeException.html",
                    "Java SE 26 Throwable API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Throwable.html",
                    "Java Language Specification, Exceptions - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-11.html"
                ]
            }
        ]
    },

    {
        title: "9. Exception Chaining, Causes, and Diagnostic Information",
        definitions: [
            "Core Definition: Exception chaining connects a higher-level exception with the underlying Throwable that caused it.",
            "Technical Definition: Throwable supports cause relationships through constructors, initCause(), and getCause(), allowing an exception to preserve a causal chain across abstraction layers.",
            "Beginner-Friendly Explanation: One exception can explain the bigger problem while remembering the smaller technical problem that originally caused it."
        ],
        lists: [
            {
                title: "9.1 Cause and getCause()",
                definitions: [
                    "Core Definition: A cause is the Throwable that explains why another Throwable was created.",
                    "Technical Definition: Throwable stores an optional cause and exposes it through getCause().",
                    "Beginner-Friendly Explanation: The cause tells you what underlying problem triggered the current exception."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Read an exception cause",
                            code: `Throwable cause = error.getCause();

if (cause != null) {
    System.out.println(cause.getMessage());
}`,
                            explanations: [
                                "getCause() returns the associated underlying Throwable.",
                                "The null check is necessary because an exception may have no cause."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Traverse a cause chain",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    public static void main(String[] args) {
        Exception root = new Exception("Root failure");
        Exception middle = new Exception("Middle failure", root);
        Exception top = new Exception("Top failure", middle);

        Throwable current = top;

        while (current != null) {
            System.out.println(current.getMessage());
            current = current.getCause();
        }
    }
}`,
                                explanations: [
                                    "root is the original failure.",
                                    "middle uses root as its cause.",
                                    "top uses middle as its cause.",
                                    "The loop follows the chain until getCause() returns null."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Top failure
Middle failure
Root failure`,
                            explanations: [
                                "The traversal starts at the highest-level exception and follows causes downward toward the root."
                            ]
                        },
                        explanations: [
                            "Cause traversal is useful when diagnosing layered applications where the top-level message alone is insufficient."
                        ]
                    }
                ],
                commonCases: [
                    "Exception translation.",
                    "Logging root causes.",
                    "Service-layer error handling.",
                    "Infrastructure diagnostics."
                ]
            },

            {
                title: "9.2 Stack Traces",
                definitions: [
                    "Core Definition: A stack trace describes the sequence of stack frames associated with where a Throwable was created or thrown and where propagation occurred.",
                    "Technical Definition: Throwable records stack trace information and exposes operations such as getStackTrace(), setStackTrace(), and printStackTrace().",
                    "Beginner-Friendly Explanation: A stack trace shows the path through your program that led to the exception."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Print a stack trace",
                            code: `try {
    throw new RuntimeException("Failure");
} catch (RuntimeException error) {
    error.printStackTrace();
}`,
                            explanations: [
                                "printStackTrace() outputs diagnostic information for the Throwable.",
                                "It is mainly a diagnostic mechanism rather than a complete logging strategy."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Inspect stack frames",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static void levelOne() {
        levelTwo();
    }

    static void levelTwo() {
        throw new IllegalStateException("Invalid state");
    }

    public static void main(String[] args) {
        try {
            levelOne();
        } catch (IllegalStateException error) {
            for (StackTraceElement frame :
                    error.getStackTrace()) {

                System.out.println(frame.getMethodName());
            }
        }
    }
}`,
                                explanations: [
                                    "levelOne calls levelTwo.",
                                    "levelTwo throws the exception.",
                                    "getStackTrace() exposes the captured frames.",
                                    "The example prints method names rather than the complete default formatting."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `levelTwo
levelOne
main`,
                            explanations: [
                                "The exact complete stack frame contents may depend on compilation and runtime context, but the relevant method sequence follows the throw site back through its callers."
                            ]
                        },
                        explanations: [
                            "StackTraceElement exposes structured location data such as class name, method name, file name, and line number when available."
                        ]
                    }
                ],
                commonCases: [
                    "Debugging production failures.",
                    "Logging exceptions.",
                    "Root-cause analysis.",
                    "Testing expected failure locations."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Replacing the original exception instead of preserving its cause",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `catch (Exception error) {
    throw new RuntimeException(
        "Operation failed"
    );
}`,
                                explanations: [
                                    "The original exception is not connected to the new exception.",
                                    "The stack trace of the new exception does not preserve the causal chain in the intended way."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `catch (Exception error) {
    throw new RuntimeException(
        "Operation failed",
        error
    );
}`,
                                explanations: [
                                    "The new exception contains the original error as its cause.",
                                    "The resulting stack trace and cause chain provide more useful diagnostics."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Check getCause() whenever an exception is translated or wrapped."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 Throwable API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Throwable.html",
                    "Java SE 26 StackTraceElement API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/StackTraceElement.html",
                    "Java Language Specification, Exceptions - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-11.html"
                ]
            }
        ]
    },

    {
        title: "10. Exception Handling in Method Overriding and APIs",
        definitions: [
            "Core Definition: Exception rules also govern inheritance and overriding relationships between methods.",
            "Technical Definition: An overriding method cannot declare broader checked exceptions than permitted by its overridden method, although it may declare narrower checked exceptions, none, or unchecked exceptions.",
            "Beginner-Friendly Explanation: When a child class overrides a parent's method, it cannot suddenly promise callers a wider set of checked failures than the parent method allowed."
        ],
        lists: [
            {
                title: "10.1 Checked Exceptions in Overriding",
                definitions: [
                    "Core Definition: A subclass method's checked-exception declarations are constrained by the method it overrides.",
                    "Technical Definition: The exception types declared by an overriding method must be compatible with the checked exception types permitted by the overridden method's throws clause.",
                    "Beginner-Friendly Explanation: A child method can throw fewer or more specific checked exceptions, but not unrelated broader checked exceptions."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Valid narrower checked exception",
                            code: `class Parent {
    void read() throws java.io.IOException {
    }
}

class Child extends Parent {
    @Override
    void read() throws java.io.FileNotFoundException {
    }
}`,
                            explanations: [
                                "FileNotFoundException is a subclass of IOException.",
                                "Therefore the overriding method's checked exception is narrower.",
                                "A Parent reference can still be used safely according to the parent's declared contract."
                            ]
                        },
                        {
                            description: "Valid no checked exception",
                            code: `class Parent {
    void read() throws java.io.IOException {
    }
}

class Child extends Parent {
    @Override
    void read() {
    }
}`,
                            explanations: [
                                "An overriding method may choose not to declare a checked exception.",
                                "The absence of a checked exception is narrower than declaring IOException."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Parent interface and specialized implementation",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `import java.io.FileNotFoundException;
import java.io.IOException;

public class Main {
    interface Loader {
        void load() throws IOException;
    }

    static class FileLoader implements Loader {
        @Override
        public void load()
                throws FileNotFoundException {
            throw new FileNotFoundException("Missing file");
        }
    }

    public static void main(String[] args) {
        Loader loader = new FileLoader();

        try {
            loader.load();
        } catch (IOException error) {
            System.out.println(error.getMessage());
        }
    }
}`,
                                explanations: [
                                    "Loader declares IOException.",
                                    "FileLoader narrows the declared checked exception to FileNotFoundException.",
                                    "The caller using the interface type only needs to handle the parent contract IOException."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Missing file`,
                            explanations: [
                                "The specialized implementation throws FileNotFoundException, which is also an IOException."
                            ]
                        },
                        explanations: [
                            "The overriding rule preserves behavioral compatibility for callers using the parent abstraction."
                        ]
                    }
                ],
                commonCases: [
                    "Framework subclasses.",
                    "Interface implementations.",
                    "Plugin systems.",
                    "Repository/service implementations."
                ]
            },

            {
                title: "10.2 Exception Specifications as API Contracts",
                definitions: [
                    "Core Definition: A method's exception behavior forms part of its practical API contract.",
                    "Technical Definition: Checked exceptions contribute to compile-time type checking, while unchecked exceptions remain part of documented behavioral expectations even without appearing in the throws clause.",
                    "Beginner-Friendly Explanation: Developers need to know not just what a method returns, but also how it can fail."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Documented API contract",
                            code: `interface UserRepository {
    User findById(long id)
            throws UserNotFoundException;
}`,
                            explanations: [
                                "The method signature communicates that a checked failure may occur.",
                                "Callers can plan their recovery or reporting strategy around the contract."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Abstraction-specific exception",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static class UserNotFoundException
            extends Exception {

        UserNotFoundException(String message) {
            super(message);
        }
    }

    interface UserRepository {
        String find(long id)
                throws UserNotFoundException;
    }

    static class MemoryUserRepository
            implements UserRepository {

        public String find(long id)
                throws UserNotFoundException {

            throw new UserNotFoundException(
                "User " + id + " was not found"
            );
        }
    }

    public static void main(String[] args) {
        UserRepository repository =
            new MemoryUserRepository();

        try {
            repository.find(42);
        } catch (UserNotFoundException error) {
            System.out.println(error.getMessage());
        }
    }
}`,
                                explanations: [
                                    "The interface exposes the domain-level failure rather than a storage implementation detail.",
                                    "The implementation satisfies the same checked exception contract.",
                                    "The caller can write handling logic against the abstraction."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `User 42 was not found`,
                            explanations: [
                                "The repository does not find the requested user and throws the custom exception."
                            ]
                        },
                        explanations: [
                            "Good exception API design aligns thrown types with the abstraction the caller is actually using."
                        ]
                    }
                ],
                commonCases: [
                    "Repository interfaces.",
                    "Service interfaces.",
                    "Framework extension points.",
                    "Public library APIs."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Broader checked exception in override",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Parent {
    void load() throws java.io.IOException {
    }
}

class Child extends Parent {
    @Override
    void load() throws Exception {
    }
}`,
                                explanations: [
                                    "Exception is broader than IOException.",
                                    "The overriding method expands the checked exception contract illegally."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `class Parent {
    void load() throws java.io.IOException {
    }
}

class Child extends Parent {
    @Override
    void load() throws java.io.FileNotFoundException {
    }
}`,
                                explanations: [
                                    "FileNotFoundException is narrower than IOException.",
                                    "The override remains compatible with the parent contract."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Compare the overriding method's checked exceptions against the exact throws clause of the inherited declaration."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, Method Overriding and Throws Clauses - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-8.html",
                    "Java Language Specification, Exceptions - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-11.html"
                ]
            }
        ]
    },

    {
        title: "11. Comprehensive Exception Handling Flow",
        definitions: [
            "Core Definition: Exception flow describes the sequence from exception creation or detection through propagation, handler selection, cleanup, and final completion.",
            "Technical Definition: Java's run-time exception model uses abrupt completion and dynamic handler selection; if a matching catch clause cannot be found, propagation continues outward, finally clauses execute as specified, and an uncaught exception terminates the current thread.",
            "Beginner-Friendly Explanation: When something goes wrong, Java stops normal execution, looks for a suitable handler, performs required cleanup, and either recovers or lets the failure continue upward."
        ],
        lists: [
            {
                title: "11.1 Complete Exception Lifecycle",
                definitions: [
                    "Core Definition: The exception lifecycle is the complete path from failure detection to final handling or thread termination.",
                    "Technical Definition: The process includes detecting or explicitly throwing a Throwable, abrupt completion, searching dynamically enclosing handlers, executing applicable finally clauses, handling or propagating the exception, and invoking uncaught-exception processing if necessary.",
                    "Beginner-Friendly Explanation: An exception has a journey: it starts at the problem, travels through method calls, gets caught somewhere or reaches the thread's uncaught-exception handling."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Complete flow demonstration",
                            code: `public class Main {
    static void level3() {
        System.out.println("Level 3: start");

        throw new IllegalStateException("Failure");

    }

    static void level2() {
        try {
            level3();
        } finally {
            System.out.println("Level 2: cleanup");
        }
    }

    static void level1() {
        try {
            level2();
        } catch (IllegalStateException error) {
            System.out.println(
                "Level 1: handled " + error.getMessage()
            );
        }
    }

    public static void main(String[] args) {
        level1();

        System.out.println("Main continues");
    }
}`,
                            explanations: [
                                "level3 throws the exception.",
                                "level2 does not catch it but its finally block executes during propagation.",
                                "The exception then reaches level1.",
                                "level1 catches it and continues normal execution after the try-catch.",
                                "main subsequently continues."
                            ]
                        }
                    ]
                }
            },

            {
                title: "11.2 Layered Exception Handling Strategy",
                definitions: [
                    "Core Definition: Layered exception handling assigns different responsibilities to different application layers.",
                    "Technical Definition: Lower-level layers detect and potentially enrich failures, while higher-level layers decide recovery, transaction policy, user communication, or termination based on the application's architecture.",
                    "Beginner-Friendly Explanation: The method closest to the problem does not always need to be the method that tells the user what happened."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Layered translation",
                            code: `static void repository() {
    try {
        // Low-level operation
    } catch (Exception error) {
        throw new RuntimeException(
            "Repository operation failed",
            error
        );
    }
}

static void service() {
    repository();
}

static void controller() {
    try {
        service();
    } catch (RuntimeException error) {
        System.out.println("Application-level failure");
    }
}`,
                            explanations: [
                                "repository creates or detects a low-level failure.",
                                "It adds abstraction-level context while preserving the cause.",
                                "controller is responsible for the final application response."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Repository-to-application propagation",
                        codeExamples: [
                            {
                                description: "Complete executable example",
                                code: `public class Main {
    static class RepositoryException
            extends RuntimeException {

        RepositoryException(
                String message,
                Throwable cause) {

            super(message, cause);
        }
    }

    static void repository() {
        try {
            throw new java.io.IOException(
                "File unavailable"
            );
        } catch (java.io.IOException error) {
            throw new RepositoryException(
                "Could not load user data",
                error
            );
        }
    }

    static void service() {
        repository();
    }

    public static void main(String[] args) {
        try {
            service();
        } catch (RepositoryException error) {
            System.out.println(error.getMessage());
            System.out.println(
                "Cause: " + error.getCause().getMessage()
            );
        }
    }
}`,
                                explanations: [
                                    "The repository detects IOException.",
                                    "The repository translates it into a repository-level exception.",
                                    "The original IOException is preserved as the cause.",
                                    "The top-level application handles the repository-level failure."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Could not load user data
Cause: File unavailable`,
                            explanations: [
                                "The high-level message describes the application-level failure.",
                                "The cause retains the original low-level explanation."
                            ]
                        },
                        explanations: [
                            "This pattern avoids exposing every infrastructure implementation detail to every caller while preserving diagnostic depth."
                        ]
                    }
                ],
                commonCases: [
                    "Repository/service/controller architecture.",
                    "REST API exception translation.",
                    "Database abstraction layers.",
                    "Messaging and infrastructure adapters."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Handling too early without enough information",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `static void repository() {
    try {
        loadData();
    } catch (Exception error) {
        System.out.println("Something failed.");
    }
}`,
                                explanations: [
                                    "The repository layer may not know whether the application should retry, report an error, roll back a transaction, or return a specific response.",
                                    "The early catch may destroy useful information."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `static void repository() {
    try {
        loadData();
    } catch (Exception error) {
        throw new RuntimeException(
            "Data access failed",
            error
        );
    }
}`,
                                explanations: [
                                    "The repository adds useful local context.",
                                    "The cause is preserved.",
                                    "A higher layer can determine the final recovery policy."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Ask which layer has enough information to decide the correct response. Catch there rather than automatically catching at the first available location."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, Run-Time Handling of an Exception - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-11.html",
                    "Java SE 26 Throwable API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Throwable.html"
                ]
            }
        ]
    },
    /*
    {
        title: "12. Exception Handling Best-Practice Reference Summary",
        definitions: [
            "Core Definition: Effective Java exception handling combines precise exception types, controlled propagation, reliable cleanup, preserved diagnostic context, and appropriate recovery policies.",
            "Technical Definition: Robust exception handling follows Java's type hierarchy, compile-time checked-exception rules, abrupt-completion semantics, resource-management facilities, and Throwable cause/suppression mechanisms.",
            "Beginner-Friendly Explanation: Good exception handling means catching the right problem, doing something useful with it, cleaning up safely, and not hiding information."
        ],
        lists: [
            {
                title: "12.1 Do and Don't Summary",
                definitions: [
                    "Core Definition: Best practices are design guidelines that make exception handling safer, more maintainable, and more diagnosable.",
                    "Technical Definition: Exception-handling quality depends on semantic exception selection, appropriate scope, preserved causal context, resource safety, and consistent application-level policies.",
                    "Beginner-Friendly Explanation: Handle errors deliberately rather than simply adding try-catch everywhere."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Preferred modern pattern",
                            code: `public class Main {
    static void process() throws java.io.IOException {
        try (var reader =
                 java.nio.file.Files.newBufferedReader(
                     java.nio.file.Path.of("data.txt"))) {

            System.out.println(reader.readLine());

        } catch (java.io.IOException error) {
            throw new java.io.IOException(
                "Unable to process data.txt",
                error
            );
        }
    }

    public static void main(String[] args) {
        try {
            process();
        } catch (java.io.IOException error) {
            System.out.println(error.getMessage());
        }
    }
}`,
                            explanations: [
                                "try-with-resources manages the reader automatically.",
                                "The lower-level IOException is preserved as the cause of a more contextual IOException.",
                                "The final caller handles the failure at an appropriate boundary."
                            ]
                        }
                    ],
                }
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Swallowing exceptions",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `try {
    process();
} catch (Exception error) {
}`,
                                explanations: [
                                    "The failure disappears without diagnostics.",
                                    "The caller cannot distinguish success from an ignored failure."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `try {
    process();
} catch (Exception error) {
    throw new RuntimeException(
        "Processing failed",
        error
    );
}`,
                                explanations: [
                                    "The failure is propagated.",
                                    "The original cause is preserved.",
                                    "A higher layer can decide how to respond."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Treat empty catch blocks as warning signs and determine explicitly whether ignoring the exception is a documented and safe policy."
                        ]
                    },
                    {
                        description: "Using exceptions for normal branching",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `try {
    int index = Integer.parseInt(input);
    System.out.println(index);
} catch (NumberFormatException error) {
    System.out.println("Not an integer.");
}`,
                                explanations: [
                                    "This is acceptable when parsing itself is the operation whose failure is exceptional.",
                                    "However, repeatedly using exceptions for ordinary expected branching can be inefficient and obscure control flow."
                                ]
                            },
                            {
                                description: "Correct alternative when validation is available",
                                code: `if (input != null && input.matches("\\\\d+")) {
    int index = Integer.parseInt(input);
    System.out.println(index);
} else {
    System.out.println("Not an integer.");
}`,
                                explanations: [
                                    "The validation check explicitly represents the expected branch.",
                                    "The distinction is especially useful when invalid input is routine rather than exceptional.",
                                    "The best approach depends on the API and required validation semantics."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Ask whether the condition represents an unusual failure or a normal expected branch. Normal branching should normally use ordinary control-flow constructs."
                        ]
                    },
                    {
                        description: "Using broad exceptions in public APIs",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `static void save()
        throws Exception {
    // ...
}`,
                                explanations: [
                                    "The broad checked type tells callers little about the actual failure contract.",
                                    "It reduces precision in API design."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `static void save()
        throws java.io.IOException {
    // ...
}`,
                                explanations: [
                                    "The method identifies the specific checked failure category.",
                                    "The caller can design an appropriate response."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: Replace overly broad exception declarations with the narrowest meaningful checked types, or intentionally translate failures into an application-specific abstraction."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification, Chapter 11 - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-11.html",
                    "Java Language Specification, Chapter 14 - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-14.html",
                    "Java Language Specification, Chapter 8 - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-8.html",
                    "Java SE 26 Throwable API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Throwable.html",
                    "Java SE 26 Exception API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Exception.html",
                    "Java SE 26 RuntimeException API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/RuntimeException.html",
                    "Java SE 26 Error API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Error.html",
                    "Java SE 26 AutoCloseable API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/AutoCloseable.html",
                    "Java SE 26 IOException API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/io/IOException.html",
                    "Java SE 26 IllegalArgumentException API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/IllegalArgumentException.html",
                    "Dev.java - Exceptions - https://dev.java/learn/exceptions/",
                    "Oracle Java Tutorials - Exceptions - https://docs.oracle.com/javase/tutorial/essential/exceptions/"
                ]
            }
        ]
    }*/
]/*[
    {
        title: 'What is Throwable?', definitions: [
            `In Java, Throwable is the root base class for all errors and exceptions in the execution hierarchy.`,
            `Only instances of Throwable (or its subclasses) can be thrown by the JVM or the throw statement.`,
            `The two primary subclasses branching from it are Error and Exception.`
        ],
    }, {
        title: 'What is Error?', definitions: [
            `Represents serious, irrecoverable problems that a reasonable application should not try to catch (e.g., JVM running out of memory).`,
            `These typically indicate catastrophic system failures.`
        ]
    }, {
        title: 'What is Exception?',
        definitions: [
            `In Java, an exception is an event that disrupts the normal execution flow of a program.`,
            `Exceptions are objects thrown at runtime, and exception handling is the mechanism used to gracefully intercept these errors, prevent app crashes, and maintain program stability.`
        ],
    }, 
]*/

export const JavaErrors: Components[] = [
    {
        title: 'What is Error?', definitions: [
            `Represents serious, irrecoverable problems that a reasonable application should not try to catch (e.g., JVM running out of memory).`,
            `These typically indicate catastrophic system failures.`,
            `They range from grammatical code violations to severe system failures.`,
            `Java errors are divided into three core categories: Syntax/Compiler Errors, Runtime Exceptions, and Logical Errors.`
        ]
    }, {
        title: 'Compile-time Errors', lists: [
            {
                title: '... expected', definition: `The compiler is missing a required structural character at a specific location.`, example: {
                    codeExamples: [
                        {description: 'Problem', code: `System.out.println("Hello World")`, explanation: 'The code fails because Java requires a semicolon ; to terminate statements.'},
                        {description: 'Solution', code: `System.out.println("Hello World");`, explanation: 'Adding ; after "Hello World") fixes the error. It also frequently occurs when closing parentheses ) or braces } are missing.'},
                    ]
                }
            }, {
                title: 'unclosed string literal', definition: `A text string enclosed in double quotes begins but does not end on the same line.`, example: {codeExamples: [
                    {description: 'Problem', code: `String message = "Welcome to Java;`, explanation: 'The string literal opening quote " before Welcome does not have a matching closing quote " before the semicolon. '},
                    {description: 'Solution', code: `String message = "Welcome to Java";`, explanation: 'To fix this, change the line to "Welcome to Java";'}
                ]}
            }, {
                title: 'illegal start of expression', definition: `The compiler encounters a token or statement that does not belong at that specific place in the code structure.`, example: {codeExamples: [
                    {description: 'Problem', code: `public class Test {\n    public static void main(String[] args) {\n        public int x = 5;\n    }\n}`, explanation: `You cannot use the public modifier inside a method body. Access modifiers belong to class-level members. 
    This error also frequently happens when you accidentally nest one method inside another.`},
                    {description: 'Solution', code: `public class Test {\n    public static void main(String[] args) {\n        int x = 5;\n    }\n}`, explanation: 'Removing public and leaving just int x = 5; fixes the error.'}
                ]}
            }, {
                title: 'not a statement', definition: `A line of code is written like an action but does not perform any valid operation or assignment recognized by Java.`, example: {codeExamples: [
                    {description: 'Problem', code: `int x = 10;\nint y = 20;\nx + y;`, explanation: 'The line x + y; calculates a value but does nothing with it. Java does not allow standalone math calculations that aren\'t assigned to a variable or passed to a method.'},
                    {description: 'Solution', code: `int x = 10;\nint y = 20;\nint sum = x + y;`, explanation: 'Fixing it requires assigning the result, like int sum = x + y;.'}
                ]}
            }, {
                title: 'cannot find symbol', definition: `The compiler cannot recognize a variable, method, or class name.`, example: {codeExamples: [
                    {description: 'Problem', code: `int speed = 50;\nSystem.out.println(sped);`, explanation: 'The variable is declared as speed. The print statement references sped. Because of the typo, the compiler does not know what sped means. '},
                    {description: 'Solution', code: `int speed = 50\nSystem.out.println(speed);`, explanation: 'Use the same variable name to avoid typo.'}
                ]}
            }, {
                title: '. . . is already defined in . . .', definition: `A variable or method name is declared more than once within the same scope.`, example: {codeExamples: [
                    {description: 'Problem', code: `int score = 10;\ndouble score = 20.5; `, explanations: [`The identifier score is created as an integer.`,`On the next line, it is declared again as a double.`,
                        `Java does not allow duplicate variable names in the same block, even if they have different data types.`]},
                    {description: 'Solution', code: `int score = 10\ndouble decimalScore = 20.5;`, explanation: 'Use different variable names to avoid naming conflicts.'}
                ]}
            }, {
                title: 'array required but . . . found', definition: `Code attempts to use square brackets [] on a variable that is not an array.`, example: {codeExamples: [
                    {description: 'Problem', code: `int total = 100;\nint value = total[1];`, explanations: ['The variable total is a single integer, not a collection.',' By adding [1], the program tries to read it like an array index.', 
                        'The compiler throws this error because a standard integer cannot be indexed.'
                    ]},
                    {description: 'Solution', code: `int total = 100;\nint[] value = new int[1];`, explanation: ''}
                ]}
            }, {
                title: '. . . has private access in . . .', definition: `Code tries to access a variable or method marked private from outside its own class.`, example: {codeExamples: [
                    {description: 'Problem', code: `class BankAccount {\n    private int balance = 500;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        BankAccount account = new BankAccount();\n        System.out.println(account.balance);\n    }\n}`, 
                        explanations: [
                            `The balance variable is marked private inside the BankAccount class. `,
                            `This restricts visibility to that class alone.`,
                            `The Main class cannot read or change it directly.`
                        ]},
                    {description: 'Solution', code: ``, explanation: 'To fix this, the class needs a public "getter" method.'}
                ]}
            }, {
                title: 'Variable Might Not Have Been Initialized', definition: `You are trying to use a local variable before assigning it a value.`, example: {codeExamples: [
                    {description: 'Problem', code: `int total;\nSystem.out.println(total); // Error`, explanation: 'Local variables do not get default values in Java. The compiler blocks execution because total has no data to print. '},
                    {description: 'Solution', code: `int total = 0; System.out.println(total);`, explanation: 'Fix this by assigning a starting value like int total = 0;.'}
                ]}
            }, {
                title: '... In ... Cannot Be Applied To ...', definition: `You called a method using arguments that do not match its defined parameters.`, example: {codeExamples: [
                    {description: 'Problem', code: `String text = "Hello";\ntext.substring(1, 4, 5); // Error`, explanation: 'The substring method accepts either one or two integer arguments. Passing three arguments violates the method signature. '},
                    {description: 'Solution', code: `String text = "Hello";\ntext.substring(1, 4); // "ell"`, explanation: 'Match the exact number and type of arguments required.'}
                ]}
            }, {
                title: 'Operator ... Cannot Be Applied To ..., ...', definition: `You used a mathematical or logical operator on incompatible data types.`, example: {codeExamples: [
                    {description: 'Problem', code: `String greeting = "Hi";\nint number = 5;\nint result = greeting * number; // Error`, explanation: 'The multiplication operator * is only for numeric types. It cannot multiply a String by an int. '},
                    {description: 'Solution', code: `greeting += "Hi";`, explanation: 'Use valid operators or methods meant for text manipulation.'}
                ]}
            }, {
                title: 'Possible Loss of Precision', definition: `You are trying to fit a larger numeric data type into a smaller one without explicit casting.`, example: {codeExamples: [
                    {description: 'Problem', code: `double pi = 3.14;\nint radius = pi; // Error`, explanation: 'A double uses 64 bits of data, while an int uses only 32 bits. Java stops this because converting would permanently delete the decimal portion. '},
                    {description: 'Solution', code: `double pi = 3.14;\nint radius = (int) pi; // Error`, explanation: 'Fix this with an explicit cast: int radius = (int) pi;.'}
                ]}
            }, {
                title: 'Incompatible Types', definition: `You tried to assign a value of one type to a variable of a completely different, unrelated type.`, example: {codeExamples: [
                    {description: 'Problem', code: `int count = "ten"; // Error`, explanation: 'Text inside quotation marks is a String. It cannot be stored directly inside an integer variable. '},
                    {description: 'Solution', code: `int countInt = 10;\nString countStr = "ten";`, explanation: 'Change the variable type to String or change the value to a number.'}
                ]}
            }, {
                title: 'Inconvertible Types', definition: `You attempted to cast a variable to a type that it can never legally become.`, example: {codeExamples: [
                    {description: 'Problem', code: `String score = "100";\nint finalScore = (int) score; // Error`, explanation: 'A String object cannot be directly cast into a primitive int because they share no inheritance relationship. '},
                    {description: 'Solution', code: `int finalScore = Integer.parseInt(score);`, explanation: 'To convert text to a number, use parsing methods like Integer.parseInt(score);.'}
                ]}
            }, {
                title: 'missing return statement', definition: `A method promises to return a specific data type but finishes execution without executing a return statement.`, example: {codeExamples: [
                    {description: 'Problem', code: `public int getNumber() {\n    int x = 5;\n    // Missing return here\n}`, explanation: 'The method header specifies it must return an int. Because the method body ends without providing an integer value via a return keyword, the compiler fails.'},
                    {description: 'Solution', code: `public int getNumber() {\n    int x = 5;\n    return x;\n}`, explanation: 'Insert return statement at the end in the method.'}
                ]}
            }, {
                title: 'missing return value', definition: `A method is declared to return a specific data type, but the return statement inside it is empty.`, example: {codeExamples: [
                    {description: 'Problem', code: `public int getAge() {\n    return; // No value provided\n}`, explanation: 'The compiler expects an integer expression immediately following the return keyword. Leaving it blank violates the contract established in the method signature.'},
                    {description: 'Solution', code: `public int getAge() {\n    return age;\n}`, explanation: 'Declare a variable or value after return statement'}
                ]}
            }, {
                title: 'cannot return a value from method whose result type is void', definition: `A method is declared with a void return type, but the code attempts to return a specific value anyway.`, example: {codeExamples: [
                    {description: 'Problem', code: `public void printMessage() {\n    System.out.println("Hello");\n    return 5; // Cannot return a value\n}`, 
                     explanation: 'A void method cannot pass data back to the caller. You may use a blank return; statement to exit early, but adding a value causes a compilation error.'},
                    {description: 'Solution', code: `public void printMessage() {\n    System.out.println("Hello");\n    System.out.println(5);\n}`, explanation: 'void is the type of return that cannot be returned'}
                ]}
            }, {
                title: 'invalid method declaration; return type required', definition: `A method is defined without specifying any return type (not even void), and its name does not match the class name.`, example: {codeExamples: [
                    {description: 'Problem', code: `public calculateSum(int a, int b) { // Missing return type\n    return a + b;\n}`, explanation: ''},
                    {description: 'Solution', code: `public int calculateSum(int a, int b) { // Missing return type\n    return a + b;\n}`, explanation: 'Java requires every method to state its return type. The only exceptions are constructors, which must exactly match the name of the class.'}
                ]}
            }, {
                title: 'unreachable statement', definition: `Code is written directly after a command that guarantees control flow will exit the block, making execution of the trailing code impossible.`, example: {codeExamples: [
                    {description: 'Problem', code: `public int doubleValue(int x) {\n    return x * 2;\n    System.out.println("Done"); // Unreachable\n}`, explanations: [`The return statement immediately halts the method and hands control back to the caller.`, 
                     `Any code placed directly after it inside the same block can never be executed.`]},
                    {description: 'Solution', code: `public int doubleValue(int x) {\n    return x * 2;\n}`, explanation: 'Remove unwanted statement after return statement.'}
                ]}
            }, {
                title: 'non-static variable cannot be referenced from a static context', definition: `Code inside a static method tries to directly read or modify an instance (non-static) variable without creating an object instance first.`, example: {codeExamples: [
                    {description: 'Problem', code: `public class Game {\n    int score = 0; // Non-static\n\n    public static void main(String[] args) {\n        score = 10; // Error\n    }\n}`,},
                    {description: 'Solution', code: `public class Game {\n    int score = 0; // Non-static\n\n    public static void main(String[] args) {\n        Game g = new Game();\n        g.score = 10;\n    }\n}`, explanation: 'Use object to access outside main method.'}
                ]}
            },{
                title: 'non-static method cannot be referenced from a static context', definition: `A static method tries to call a non-static method directly without referencing a specific object instance.`, example: {codeExamples: [
                    {description: 'Problem', code: `public class Tool {\n    public void activate() { } // Non-static\n\n    public static void main(String[] args) {\n        activate(); // Error\n    }\n}`, explanation: ''},
                    {description: 'Solution', code: `public class Tool {\n    public void activate() { } // Non-static\n\n    public static void main(String[] args) {\n        Tool t = new Tool();\n        t.activate();\n    }\n}`, explanation: 'Use Object to access outside main method.'}
                ]}
            },
        ]
    }
]

export const JavaRuntimeErrors: Components[] = [
    {
        title: 'What is Runtime Error?'
    }, {
        title: 'Runtime Exceptions (Unchecked)', lists: [
            {
                title: 'ArithmeticError / ArithmeticException', definition: `Occurs when an illegal arithmetic operation is performed, such as division by zero.`, example: {codeExamples: [
                    {description: 'Problem', code: `int result = 10 / 0;\nSystem.out.println(result);`, explanation: 'The program tries to divide 10 by 0, which is mathematically impossible, so it throws an ArithmeticException.'},
                    {description: 'Solution', code: `int divisor = 0;\nint result = 10 / divisor;\n\nif(divisor != 0) {\n    System.out.println(result);\n}`, explanation: ''}
                ]}
            }, {
                title: 'ArrayIndexOutOfBoundsException', definition: `Occurs when trying to access an array index that does not exist.`, example: {codeExamples: [
                    {description: 'Problem', code: `int[] numbers = {1, 2, 3};\n\nSystem.out.println(numbers[5]);`, explanation: 'The array contains only indexes 0–2. Index 5 does not exist.'},
                    {description: 'Solution', code: `int[] numbers = {1, 2, 3};\n\nif (index >= 0 && index < numbers.length) {\n    System.out.println(numbers[index]);\n}`, explanation: ''}
                ]}
            }, {
                title: 'ConcurrentModificationException', definition: `Occurs when a collection is modified while being iterated.`, example: {codeExamples: [
                    {description: 'Problem', code: `ArrayList<String> names = new ArrayList<>();\n\nnames.add("John");\nnames.add("Mary");\n\nfor(String name : names) {\n    names.remove(name);\n}`, explanation: 'The list is modified while Java is still looping through it.'},
                    {description: 'Solution', code: `Iterator<String> iterator = names.iterator();\nwhile (iterator.hasNext()) {\n    String name = iterator.next();\n    iterator.remove(); // Safely removes the current element\n}`, explanation: ''}
                ]}
            }, {
                title: 'InputMismatchException', definition: `Occurs when user input does not match the expected type.`, example: {codeExamples: [
                    {description: 'Problem', code: `Scanner sc = new Scanner(System.in);\n\nint age = sc.nextInt();\n\n// When it enters a string like "Hello", it will falls InputMismatchException`, explanation: 'Java expected an integer but received text.'},
                    {description: 'Solution', code: ``, explanation: ''}
                ]}
            }, {
                title: 'NegativeArraySizeException', definition: `Occurs when an array is created with a negative size.`, example: {codeExamples: [
                    {description: 'Problem', code: `int[] arr = new int[-5];`, explanation: 'Array sizes cannot be negative.'},
                    {description: 'Solution', code: `int num = -5;\n\nif(num > 0) {\n    // Code Here\n}`, explanation: ''}
                ]}
            }, {
                title: 'NullPointerException', definition: 'Occurs when trying to use an object reference that is `null`.', example: {codeExamples: [
                    {description: 'Problem', code: `String name = null;\n\nSystem.out.println(name.length());`, explanation: '`name` points to nothing (`null`), so Java cannot call `length()`.'},
                    {description: 'Solution', code: `if(name != null) {\n    System.out.println(name.length());\n}`, explanation: ''}
                ]}
            }, {
                title: 'NumberFormatException', definition: `Occurs when a string cannot be converted to a number.`, example: {codeExamples: [
                    {description: 'Problem', code: `int num = Integer.parseInt("Hello");`, explanation: '`"Hello"` is not a valid integer value.'},
                    {description: 'Solution', code: ``, explanation: ''}
                ]}
            }, {
                title: 'RuntimeException', definition: `The parent class of many unchecked exceptions.`, example: {codeExamples: [
                    {description: 'Problem', code: `throw new RuntimeException("Something went wrong");`, explanation: 'A generic runtime error was manually thrown.'},
                ]}
            }, {
                title: 'StringIndexOutOfBoundsException', definition: `Occurs when trying to access a string index that does not exist.`, example: {codeExamples: [
                    {description: 'Problem', code: `String text = "Java";\nSystem.out.println(text.charAt(10));`, explanation: 'The string has only 4 characters (indexes 0–3).'},
                    {description: 'Solution', code: `String text = "Java";\nint num = 10;\n\nif(num > 0 && text.length() > num) {\n    System.out.println(text.charAt(num));\n}`, explanation: ''}
                ]}
            }, {
                title: 'IllegalArgumentException', definition: `Occurs when an invalid argument is passed to a method.`, example: {codeExamples: [
                    {description: 'Problem', code: `Thread.sleep(-1000);`, explanation: 'Sleep time cannot be negative.'},
                    {description: 'Solution', code: `int num = -1000\n\nif(num > 0) {\n    Thread.sleep(num);\n} else {\n    System.out.println("It cannot be negative");\n}`, explanation: ''}
                ]}
            }, {
                title: 'IllegalStateException', definition: `Occurs when a method is called at an inappropriate time.`, example: {codeExamples: [
                    {description: 'Problem', code: `import java.util.Scanner;\n
public class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        sc.close();\n        sc.nextLine();\n    }\n}`, explanation: 'The scanner was already closed, but the program tried to use it again.'},
                    {description: 'Solution', code: ``, explanation: ''}
                ]}
            },
        ]
    }, {
        title: 'Checked Exceptions', lists: [
            {
                title: 'ClassNotFoundException', definition: `Occurs when Java cannot find a class during runtime.`, example: {codeExamples: [
                    {code: `try {\n    Class.forName("Student");\n} catch (ClassNotFoundException e) {\n    System.out.println("Class not found");\n}`, explanation: 'Java searches for a class named `Student`, but it does not exist in the classpath.'}
                ]}
            }, {
                title: 'FileNotFoundException', definition: `Occurs when a file cannot be located.`, example: {codeExamples: [
                    {code: `try {\n    FileReader file = new FileReader("abc.txt");\n} catch (FileNotFoundException e) {\n    System.out.println("File not found");\n}`, explanation: 'The file `abc.txt` does not exist in the specified location.'}
                ]}
            }, {
                title: 'InterruptedException', definition: `Occurs when a thread is interrupted while waiting or sleeping.`, example: {codeExamples: [
                    {code: `Thread thread = new Thread(() -> {\n    try {\n        Thread.sleep(5000);\n    } catch (InterruptedException e) {\n        System.out.println("Thread interrupted");\n    }\n});\n\nthread.start();\nthread.interrupt();`, 
                        explanation: 'The sleeping thread was interrupted before finishing.'}
                ]}
            }, {
                title: 'InvalidClassException', definition: `Occurs during serialization when a class definition changes.`, example: {codeExamples: [
                    {code: `// Usually happens when serialVersionUID changes.`, explanation: 'The serialized object version does not match the current class version.'}
                ]}
            }, {
                title: 'IOException', definition: `Occurs when an input/output operation fails.`, example: {codeExamples: [
                    {code: `try {\n    FileReader file = new FileReader("data.txt");\n    file.close();\n} catch (IOException e) {\n    System.out.println("I/O Error");\n}`, 
                        explanation: 'Problems with reading or writing files trigger this exception.'}
                ]}
            }, {
                title: 'NoSuchFieldException', definition: `Occurs when trying to access a field that does not exist.`, example: {codeExamples: [
                    {code: `class Student {\n    String name;\n}\n
public class Main {\n    public static void main(String[] args) {\n        try {\n            Student.class.getField("age");\n        } catch (NoSuchFieldException e) {\n            System.out.println("Field not found");\n        }\n    }\n}`, 
                    explanation: 'The class has `name` but no `age` field.'}
                ]}
            }, {
                title: 'NoSuchMethodException', definition: `Occurs when a method being accessed does not exist.`, example: {codeExamples: [
                    {code: `class Student {\n    void display() {}\n}\n
public class Main {\n    public static void main(String[] args) {\n        try {\n            Student.class.getMethod("show");\n        } catch (NoSuchMethodException e) {\n            System.out.println("Method not found");\n        }\n    }\n}`, 
                    explanation: 'The class contains `display()` but not `show()`.'}
                ]}
            }, {
                title: 'TypeNotPresentException', definition: `Occurs when a required type cannot be found.`, example: {codeExamples: [
                    {code: `// Commonly occurs with annotations or reflection.`, explanation: 'Java expects a type that is unavailable during execution.'}
                ]}
            }, 
        ]
    }, {
        title: 'Errors (JVM Errors)', lists: [
            {
                title: 'ClassFormatError', definitions: [
                    'Occurs when the JVM finds an invalid or corrupted `.class` file.',
                    'Usually occurs when a class file is corrupted. Not easily reproduced with normal Java code.',
                    'The JVM expects a properly formatted bytecode file. If the file is damaged or modified incorrectly, this error occurs.'
                ]
            }, {
                title: 'IncompatibleClassChangeError', definitions: [
                    'Occurs when a class changes after dependent classes have already been compiled.',
                    'Happens after recompiling one class but not others. Difficult to reproduce in a simple program.',
                    'One class expects an older version of another class, causing incompatibility.'
                ]
            }, {
                title: 'NoClassDefFoundError', definitions: [
                    'Occurs when a class existed during compilation but is missing at runtime.',
                    'Compile with Student.class available. Delete Student.class before running',
                    'The JVM cannot find the required class during execution.'
                ],
            }, 
        ]
    }
]
export const JavaExceptions: Components[] = [
    {
        title: 'What is Try-Catch?', definitions: [
            `A Java try-catch block is a fundamental structure used in exception handling.`,
            `It isolates code that might throw an error and intercepts it, preventing your program from crashing`,
        ]
    }, {
        title: 'What is try block?', definitions: [
            `The block of code that contains the instructions which might throw or generate an exception during runtime.`,
            `Wraps the code that might throw an exception.`,
            `If an error happens, execution immediately transfers out of the try block.`
        ], example: {
            codeExample: {code: `try {\n    int[] numbers = {1, 2, 3};\n    System.out.println(numbers[10]); // Throws ArrayIndexOutOfBoundsException\n}`},
            explanation: 'Java evaluates the lines inside sequentially. Because the array only has 3 elements, accessing index 10 fails, and execution skips the rest of the try block.'
        }
    }, {
        title: 'What is catch block?', definitions: [
            `The block of code that is executed immediately when a specific exception thrown by the try block is caught.`,
            `Immediately follows the try block.`,
            `It "catches" and handles specific exceptions thrown by the try block.`
        ], example: {
            codeExample: {code: `catch (ArrayIndexOutOfBoundsException e) {\n    System.out.println("Error: Index is out of bounds!");\n}`},
            explanation: 'If the try block throws an ArrayIndexOutOfBoundsException, this block executes to handle it, preventing a program crash and printing the friendly error string.'
        }
    }, {
        title: 'Example of try-catch block', example: {
            codeExample: {
                code: `try {\n    int[] numbers = {1, 2, 3};\n    System.out.println(numbers[10]); // Throws ArrayIndexOutOfBoundsException\n} catch (ArrayIndexOutOfBoundsException e) {\n    System.out.println("Error: Index is out of bounds!");\n}`
            }, explanation: ''
        }
    }, {
        title: 'Multiple catch Blocks', definitions: [
            `Java multiple catch blocks allow a single try block to execute code that might throw different types of exceptions, routing each one to a tailored handling block.`,
            `This architecture prevents generic error messaging and ensures specialized recovery tasks execute depending on the failure.`
        ],
        examples: [
            {
                description: 'Basic Multiple Catch Block',
                codeExample: {
                    code: `try {\n    int[] numbers = {1, 2, 3};\n    int division = 10 / 0;    // Throws ArithmeticException\n    System.out.println(numbers[5]); 
} catch (ArithmeticException e) {\n    System.out.println("Error: Cannot divide by zero.");
} catch (ArrayIndexOutOfBoundsException e) {\n    System.out.println("Error: Array index out of bounds.");\n}`
                }, outputExample: {outputCode: `Error: Cannot divide by zero.`},
                explanations: [
                    `The Java Virtual Machine (JVM) executes code sequentially inside the try block. `,
                    `The line 10 / 0 triggers an ArithmeticException. `,
                    `The JVM immediately stops further execution inside the try block, skips the array print statement, and scans down the catch list. `,
                    `It finds a match in the first catch block, executes its print statement, and then bypasses the second catch block entirely.`
                ]
            }, {
                description: 'Exception Hierarchy Ordering',
                codeExample: {
                    code: `try {\n    String str = null;\n    System.out.println(str.length()); // Throws NullPointerException
} catch (NullPointerException e) {\n    System.out.println("Error: Reference variable is null.");
} catch (RuntimeException e) {\n    System.out.println("Error: A runtime exception occurred.");
} catch (Exception e) {\n    System.out.println("Error: A general exception occurred.");\n}`
                },
                outputExample: {outputCode: `Error: Reference variable is null.`},
                explanations: [
                    `NullPointerException is a subclass of RuntimeException, which is a subclass of Exception. `,
                    `The JVM scans the handlers from top to bottom. `,
                    `Because the specific child NullPointerException is listed first, it handles the error cleanly.`,
                    `Swapping the order by placing Exception e at the top will crash the Java compiler with an unreachable catch block error.`
                ]
            }
        ]
    }, {
        title: "Multi-catch Block (Java 7+)", definitions: [
            `The Java multi-catch block allows a single catch clause to handle more than one type of exception by separating them with a vertical bar (|).`,
            `Introduced in Java 7, this feature significantly reduces boilerplate code when different exceptions require identical handling logic.`,
        ], example: {
            codeExample: {
                code: `try {\n    String text = null;\n    System.out.println(text.length());  // Throws NullPointerException\n    int result = 10 / 0;                // Throws ArithmeticException
} catch (ArithmeticException | NullPointerException e) {\n    System.out.println("Critical application error caught: " + e.getClass().getSimpleName());\n}`
            },
            explanations: [
                `Syntax: The catch parameter list specifies alternative exceptions using |. The exception variable (e) behaves as a final variable inside the block, meaning it cannot be reassigned.`,
                `Execution flow: On line 5, calling .length() on a null variable throws a NullPointerException.`,
                `Handling: Java checks the combined catch block list. Since NullPointerException matches one of the piped types, control enters the block. It logs the failure using a single, unified line of code. `
            ]
        }
    }, {
        title: 'finally block', definitions: [
            `A block that always executes after the try and catch blocks finish, ensuring crucial routines run regardless of whether an exception was raised, caught, or completely missed.`,
            `Executes a mandatory block of clean-up operations regardless of execution outcomes.`,
        ], examples: [
            {
                description: 'Standard Execution (No Exception Triggers)', codeExample: {
                    code: `try {\n    System.out.println("Step 1: Inside try block. Performing safe operations.");\n    int sum = 10 + 20; 
} catch (ArithmeticException e) {\n    System.out.println("Step 2: Inside catch block. This will not print.");
} finally {\n    System.out.println("Step 3: Inside finally block. Cleaning up resources.");\n}\nSystem.out.println("Step 4: Outside the block structures.");`
                },
                explanations: [
                    `The virtual machine executes the complete statement pool inside the try area.`,
                    `Because no operational failure manifests, program execution skips past the catch routine.`,
                    `The runtime proceeds into the finally segment.Normal sequential instructions downstream continue after the exit barrier.`,
                ]
            }, {
                description: 'Caught Exception Lifecycle', codeExample: {
                    code: `try {\n    System.out.println("Step 1: Inside try block. Preparing division.");\n    int result = 50 / 0;\n    System.out.println("This point is never reached.");
} catch (ArithmeticException e) {\n    System.out.println("Step 2: Inside catch block. Handled error: " + e.getMessage());
} finally {\n    System.out.println("Step 3: Inside finally block. Releasing file streams.");\n}\nSystem.out.println("Step 4: Outside the block structures.");`
                },
                explanations: [
                    `Dividing a value by zero prompts the runtime to immediately generate an ArithmeticException.`,
                    `Any subsequent statements residing below the point of failure inside the try block are abandoned.`,
                    `The matching catch parameter catches the operational error and handles the logging statement.`,
                    `The finally segment executes its mandatory logic before standard execution resumes on the outer program boundary. `
                ]
            },{
                description: 'Uncaught / Propagated Exceptions', codeExample: {
                    code: `try {\n    System.out.println("Step 1: Inside try block. Generating array mismatch.");\n    int[] numbers = {1, 2, 3};\n    int crash = numbers[10]; 
} catch (ArithmeticException e) {\n    System.out.println("Step 2: Inside catch block. This handles math errors, not array mismatches.");
} finally {\n    System.out.println("Step 3: Inside finally block. Guaranteed clean-up completes.");\n}\nSystem.out.println("Step 4: This tracking line will never be seen.");`
                },
                explanations: [
                    `Indexing past array structural boundaries triggers an ArrayIndexOutOfBoundsException.`,
                    `The engine looks for a matching catch clause, but find only an unrelated handler for ArithmeticException.`,
                    `The system halts propagation temporarily to execute the finally operations safely.`,
                    `Following the finally block's exit, the exception bubbles up, terminating thread execution and preventing the trailing print statement from running. `
                ]
            },{
                description: 'Interaction with Return Statements', codeExample: {
                    code: `static int getValue() {\n    try {\n        System.out.println("Step 1: Inside try block. Executing calculation.");\n        return 100; 
    } catch (Exception e) {\n        System.out.println("Inside catch block.");\n        return 200;
    } finally {\n        System.out.println("Step 2: Inside finally block. Intercepting method exit.");\n    }\n}\n\npublic static void main(String[] args) {\n    int outcome = getValue();\n    System.out.println("Step 3: Main received: " + outcome);\n}`
                },
                explanations: [
                    `The return instruction registers the integer literal 100 as the method's intended return value.`,
                    `The runtime forces execution into the finally structural area before exiting the method frame.`,
                    `Once the finally tasks end, control yields back to the calling structure, outputting the value 100.`,
                    `Note: If a return keyword is added directly inside the finally area, it will permanently overwrite the value returned by the try or catch blocks. This is generally considered a bad practice`
                ]
            },{
                description: 'Exceptions via System.exit() Avoidance', codeExample: {
                    code: `try {\n    System.out.println("Step 1: Inside try block. Killing JVM process.");\n    System.exit(0); 
} catch (Exception e) {\n    System.out.println("Inside catch block.");\n} finally {\n    System.out.println("This tracking statement will never execute.");\n}`
                },
                explanations: [
                    `The structural command System.exit(0) kills the host process.`,
                    `The operating system reclaims allocated application allocations instantly.`,
                    `Because the runtime environment is shut down, execution halts before entering the finally block.`,
                ]
            },
        ]
    }, {
        title: 'Try-with-resources',
        definitions: [
            `Try-with-resources is a exception handling mechanism that automatically closes resources at the end of the statement.`,
            `A resource is an object that must be closed after the program is finished with it (e.g., files, network connections, database handles).`
        ],
        examples: [
            {
                codeExample: {
                    code: `import java.io.BufferedReader;\nimport java.io.FileReader;\nimport java.io.IOException;\n
public class StandardExample {
    public static void main(String[] args) {\n        try (BufferedReader reader = new BufferedReader(new FileReader("input.txt"))) {\n            System.out.println(reader.readLine());\n        } catch (IOException e) {\n            System.err.println("Error reading file: " + e.getMessage());\n        }\n    }\n}`
                },
                explanations: [
                    `Declaration: The BufferedReader is declared and initialized inside the parentheses immediately following the try keyword.`,
                    `Scope: The reader variable is visible only within the scope of the try block.`,
                    `Automatic Closing: When the execution exits the try block (normally or due to an exception), Java automatically invokes reader.close().`,
                    `Execution Order: Resources are closed before any matching catch or finally blocks are executed.`
                ]
            }
        ]
    }
]


export const JavaThrow: Components[] = [
    {
        title: 'What is throw Exception?', definitions: [
            `The Java throw keyword is used to explicitly create and trigger an exception from a method or any block of code.`,
            `It forces the program flow to stop normal execution and jump to the nearest matching catch block.`,
        ]
    }, {
        title: 'Throwing Unchecked Exceptions (Runtime)', definition: 'Used for exceptions that inherit from RuntimeException. They do not need to be explicitly caught or declared in the method signature (compile-time safe).', example: {
            codeExample: {
                code: `public class ThrowExample {\n    static void checkAge(int age) {\n        if (age < 18) {\n            throw new ArithmeticException("Access denied. You must be at least 18.");\n        } else {\n            System.out.println("Access granted!");\n        }\n    }
    public static void main(String[] args) {\n        checkAge(15);\n    }\n}`
            },
            outputExample: {outputCode: `ERROR!\nException in thread "main" java.lang.ArithmeticException: Access denied. You must be at least 18.\n    at Main.checkAge(Main.java:4)\n    at Main.main(Main.java:11)`},
            explanations: [
                `If checkAge(15) is called, the condition is true, and the throw keyword manually triggers an ArithmeticException. `,
                `The program stops and the custom error message is printed.`
            ]
        }
    }, {
        title: 'Throwing Checked Exceptions', definition: 'Used for exceptions that inherit directly from the Exception class. You must either handle them in a try-catch block or declare them in the method signature using the throws keyword, or the code will not compile.', example: {
            codeExample: {
                code: `import java.io.IOException;\n\npublic class ThrowCheckedExample {\n    static void readFile(String fileName) throws IOException {\n        if (fileName == null) {\n            throw new IOException("File not found!");\n        }\n        System.out.println("Reading file...");\n    }\n
    public static void main(String[] args) {\n        try {\n            readFile(null);\n        } catch (IOException e) {\n            System.out.println("Error caught: " + e.getMessage());\n        }\n    }\n}`
            },
            outputExample: {outputCode: `Error caught: File not found!`},
            explanations: [
                `Because IOException is a checked exception, the method must declare throws IOException. `,
                `When throw new IOException() is triggered, it gets caught by the try-catch block in the main method, handling the error gracefully.`
            ]
        }
    }, {
        title: 'Throwing Custom Exceptions', definition: 'You can create your own exception classes (inheriting from Exception or RuntimeException) to represent specific business logic errors.', example: {
            codeExample: {
                code: `// Custom Exception\nclass InsufficientFundsException extends Exception {\n    public InsufficientFundsException(String message) {\n        super(message);\n    }\n}\n\npublic class CustomThrowExample {\n    static void withdraw(double amount) throws InsufficientFundsException {
        double balance = 50.00;\n        if (amount > balance) {\n            throw new InsufficientFundsException("Withdrawal failed! Insufficient funds.");\n        }\n        System.out.println("Withdrawal successful.");\n    }\n
    public static void main(String[] args) {\n        try {\n            withdraw(100.00);\n        } catch (InsufficientFundsException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}`
            },
            outputExample: {outputCode: `Withdrawal failed! Insufficient funds.`},
            explanations: [
                `Instead of relying on standard Java exceptions, the withdraw method throws a custom InsufficientFundsException when the withdrawal amount exceeds the balance.`,
                `This provides highly readable, application-specific error handling.`
            ]
        }
    }, {
        title: 'Rethrowing an Exception', definition: 'Capturing an exception in a catch block and explicitly throwing it again. This is used when you want to log the error at one level but let a higher-level method handle it.', example: {
            codeExample: {
                code: `public class RethrowExample {\n    static void process() {\n        try {\n            int result = 10 / 0;\n        } catch (ArithmeticException e) {\n            System.out.println("Logged: Exception occurred.");\n            throw e; // Rethrowing the caught exception\n        }\n    }\n
    public static void main(String[] args) {\n        try {\n            process();\n        } catch (ArithmeticException e) {\n            System.out.println("Re-caught in main: " + e.getMessage());\n        }\n    }\n}`
            },
            outputExample: {outputCode: `Logged: Exception occurred.\nRe-caught in main: / by zero`},
            explanation: `The process method catches the division-by-zero error, logs that it happened, and uses throw e to pass that exact same exception up to the main method, where it is caught again.`
        }
    }
]
