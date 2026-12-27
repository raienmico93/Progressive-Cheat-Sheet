import { type Components } from "../../../../components/Documentation";

export const PythonFileHandling: Components[] = [
    {
        title: "Python File Handling",
        definitions: [
            "Core Definition: Python file handling is the process of creating, opening, reading, writing, modifying, organizing, and managing files and filesystem resources from Python programs.",
            "Technical Definition: Python file handling uses file objects and related standard-library facilities such as the built-in open() function, io, pathlib, os, shutil, tempfile, and related modules to perform text, binary, sequential, and random-access I/O while managing buffering, encoding, filesystem paths, exceptions, and resource lifetimes.",
            "Beginner-Friendly Explanation: File handling lets a Python program save information into files, retrieve information later, update existing files, and work with files and folders on a computer."
        ]
    },

    {
        title: "1. Opening and Closing Files",
        definitions: [
            "Core Definition: Opening a file creates a Python file object connected to a filesystem resource so that the program can perform I/O operations.",
            "Technical Definition: The built-in open() function returns a file object configured according to parameters such as file path, mode, buffering, encoding, errors, newline, closefd, and opener.",
            "Beginner-Friendly Explanation: Before Python can read or write a file, it normally has to open that file; after the work is complete, the file should be closed."
        ],
        lists: [
            {
                title: "open() Function",
                definitions: [
                    "Core Definition: open() is Python's standard high-level function for opening files.",
                    "Technical Definition: open(file, mode='r', buffering=-1, encoding=None, errors=None, newline=None, closefd=True, opener=None) returns a file object configured for the requested I/O mode.",
                    "Beginner-Friendly Explanation: open() tells Python which file to use and what you want to do with it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General open() syntax.",
                            code: `open(file, mode='r', buffering=-1, encoding=None, errors=None, newline=None, closefd=True, opener=None)`,
                            explanations: [
                                "`file` identifies the path or path-like object.",
                                "`mode` specifies the desired access and I/O type.",
                                "`buffering` controls buffering behavior.",
                                "`encoding` selects the text encoding and applies to text mode.",
                                "`errors` controls encoding/decoding error handling.",
                                "`newline` controls universal newline behavior in text mode.",
                                "`closefd` controls whether an underlying file descriptor is closed.",
                                "`opener` can provide a custom low-level opening mechanism."
                            ]
                        },
                        {
                            description: "Minimal read operation.",
                            code: `file = open("example.txt", "r", encoding="utf-8")`,
                            explanations: [
                                "example.txt is requested.",
                                "`r` selects read mode.",
                                "`encoding=\"utf-8\"` specifies the decoding used for text.",
                                "The result is assigned to the variable `file`."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Open, write, and manually close a text file.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `# Open the file in write mode.
file = open("notes.txt", "w", encoding="utf-8")

# Write text into the file.
file.write("Python File Handling")

# Explicitly close the file.
file.close()`,
                                explanations: [
                                    "The file is opened in write mode.",
                                    "The UTF-8 encoding is explicitly selected.",
                                    "write() stores the specified string.",
                                    "close() releases the file resource."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `No console output.

Contents of notes.txt:
Python File Handling`,
                            explanations: [
                                "The program does not call print(), so the terminal remains silent.",
                                "The resulting file contains the written text.",
                                "Because `w` mode is used, an existing file with that name is replaced."
                            ]
                        },
                        explanations: [
                            "Step 1: Run the Python program.",
                            "Step 2: Python opens notes.txt in write mode.",
                            "Step 3: The text is written.",
                            "Step 4: The file is explicitly closed.",
                            "Step 5: Open notes.txt separately to verify its contents."
                        ]
                    },
                    {
                        description: "Open an existing file for reading.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `# Open the existing text file.
file = open("notes.txt", "r", encoding="utf-8")

# Read all text from the file.
content = file.read()

# Display the content.
print(content)

# Close the file.
file.close()`,
                                explanations: [
                                    "The file is opened in read mode.",
                                    "read() retrieves all remaining text.",
                                    "print() displays the content.",
                                    "close() releases the file resource."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Python File Handling`,
                            explanations: [
                                "The output matches the text previously stored in notes.txt."
                            ]
                        },
                        explanations: [
                            "The file must exist before `r` mode can successfully open it.",
                            "Reading returns a string because this example uses text mode."
                        ]
                    }
                ],
                commonCases: [
                    "Opening a configuration file before processing its contents.",
                    "Opening a report file before generating output.",
                    "Opening a dataset for sequential processing."
                ]
            },

            {
                title: "with Statement and Context Managers",
                definitions: [
                    "Core Definition: A context manager provides a structured mechanism for acquiring and releasing a resource automatically.",
                    "Technical Definition: A file object can be used as a context manager so that a `with open(...) as file:` block automatically closes the file when control leaves the block, including when an exception occurs.",
                    "Beginner-Friendly Explanation: `with` lets Python automatically close the file after you finish using it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General context-manager syntax.",
                            code: `with open("file.txt", "r", encoding="utf-8") as file:
    data = file.read()`,
                            explanations: [
                                "`with` begins the context-management block.",
                                "open() creates the file object.",
                                "`as file` assigns the resource to a local variable.",
                                "The indented statements execute while the file is open.",
                                "When the block ends, Python closes the file automatically."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Recommended file-reading pattern.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `# Open the file using a context manager.
with open("notes.txt", "r", encoding="utf-8") as file:
    # Read the complete file.
    content = file.read()

    # Display the content while the file is open.
    print(content)

# The file has been closed automatically here.`,
                                explanations: [
                                    "The with statement opens the file.",
                                    "read() retrieves its contents.",
                                    "print() displays the content.",
                                    "The file is automatically closed after the indented block."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Python File Handling`,
                            explanations: [
                                "The program prints the content stored in notes.txt.",
                                "The file is automatically closed when execution leaves the with block."
                            ]
                        },
                        explanations: [
                            "Step 1: Open the file through open().",
                            "Step 2: Enter the with block.",
                            "Step 3: Perform the required I/O.",
                            "Step 4: Exit the block.",
                            "Step 5: The context manager closes the file."
                        ]
                    },
                    {
                        description: "Verifying automatic closure.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `# Open the file in a context manager.
with open("notes.txt", "r", encoding="utf-8") as file:
    print(file.closed)

# The file is closed after leaving the block.
print(file.closed)`,
                                explanations: [
                                    "Inside the with block, the file is open.",
                                    "After the block, the same file object reports that it is closed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `False\nTrue`,
                            explanations: [
                                "`False` means the stream is still open inside the block.",
                                "`True` means it has been closed after leaving the block."
                            ]
                        },
                        explanations: [
                            "This directly demonstrates the resource-management advantage of the context-manager pattern."
                        ]
                    }
                ],
                commonCases: [
                    "Almost all ordinary file-reading and file-writing operations.",
                    "Database and network resource handling through other context managers.",
                    "Exception-safe resource management."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using a file after it has been manually closed.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `file = open("notes.txt", "r", encoding="utf-8")
file.close()

print(file.read())`,
                                explanations: [
                                    "The file is explicitly closed.",
                                    "read() is then called on a closed stream.",
                                    "Python raises ValueError for I/O on a closed file."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `with open("notes.txt", "r", encoding="utf-8") as file:
    content = file.read()

print(content)`,
                                explanations: [
                                    "The content is retrieved while the file is open.",
                                    "The string remains available after the file closes.",
                                    "The program does not need to read from the closed file object."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: identify whether the error occurs before or after the resource's lifecycle boundary."
                        ]
                    },
                    {
                        description: "Forgetting to close a manually opened file.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `file = open("notes.txt", "w", encoding="utf-8")
file.write("Important data")
# File is never explicitly closed.`,
                                explanations: [
                                    "The file may remain open longer than intended.",
                                    "Buffered data may not be flushed as expected.",
                                    "The Python documentation recommends with for normal file handling."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `with open("notes.txt", "w", encoding="utf-8") as file:\n    file.write("Important data")`,
                                explanations: [
                                    "The file is closed automatically.",
                                    "The context manager guarantees cleanup when the block exits."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: replace manual open()/close() patterns with a context manager when the file's entire lifetime fits naturally inside one code block."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Python Tutorial: Reading and Writing Files - https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files",
                    "Python Built-in open() Documentation - https://docs.python.org/3/library/functions.html#open",
                    "Python Documentation: Context Manager Types - https://docs.python.org/3/library/stdtypes.html#typecontextmanager"
                ]
            }
        ]
    },

    {
        title: "2. File Modes",
        definitions: [
            "Core Definition: File modes specify how an opened file may be accessed and whether operations are performed in text or binary form.",
            "Technical Definition: The mode parameter of open() is a string composed from access, update, creation, and text/binary indicators such as r, w, x, a, +, t, and b.",
            "Beginner-Friendly Explanation: The mode tells Python whether you want to read, write, append, create, or update a file."
        ],
        lists: [
            {
                title: "Read Mode - r",
                definitions: [
                    "Core Definition: `r` opens an existing file for reading.",
                    "Technical Definition: Read mode provides text input by default and positions the stream at the beginning of the file.",
                    "Beginner-Friendly Explanation: `r` means 'read this existing file.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Read mode syntax.",
                            code: `with open("data.txt", "r", encoding="utf-8") as file:
    data = file.read()`,
                            explanations: [
                                "`r` selects reading.",
                                "The file must already exist.",
                                "The returned data is a string in text mode."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Read an entire text file.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `# Open data.txt for reading.
with open("data.txt", "r", encoding="utf-8") as file:
    # Read every character.
    content = file.read()

# Print the complete content.
print(content)`,
                                explanations: [
                                    "The file is opened for reading.",
                                    "read() consumes all remaining text.",
                                    "The content is printed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Alice
Bob
Charlie`,
                            explanations: [
                                "The output corresponds to three lines stored in data.txt."
                            ]
                        },
                        explanations: [
                            "Use this pattern when the file is reasonably small and loading its complete contents into memory is acceptable."
                        ]
                    }
                ],
                commonCases: [
                    "Reading configuration files.",
                    "Reading small text documents.",
                    "Loading complete templates."
                ]
            },

            {
                title: "Write Mode - w",
                definitions: [
                    "Core Definition: `w` opens a file for writing and replaces existing content.",
                    "Technical Definition: Write mode truncates an existing file to zero length or creates the file if it does not exist.",
                    "Beginner-Friendly Explanation: `w` writes a new version of the file and can erase old contents."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Write mode syntax.",
                            code: `with open("output.txt", "w", encoding="utf-8") as file:
    file.write("New content")`,
                            explanations: [
                                "`w` selects write mode.",
                                "An existing file is truncated.",
                                "A nonexistent file is created."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Replacing file contents.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `# Open output.txt in write mode.
with open("output.txt", "w", encoding="utf-8") as file:
    # Replace the file contents.
    file.write("Version 2")`,
                                explanations: [
                                    "The previous contents, if any, are removed.",
                                    "`Version 2` becomes the complete file content."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `No console output.

Contents of output.txt:
Version 2`,
                            explanations: [
                                "The program writes to the file rather than the terminal."
                            ]
                        },
                        explanations: [
                            "Use w deliberately because the destructive truncation behavior is part of its semantics."
                        ]
                    }
                ],
                commonCases: [
                    "Generating reports from scratch.",
                    "Regenerating cache files.",
                    "Producing fresh export files."
                ]
            },

            {
                title: "Append Mode - a",
                definitions: [
                    "Core Definition: `a` opens a file for writing while preserving existing content and placing new writes at the end.",
                    "Technical Definition: Append mode positions writes at the end of the file and creates the file when it does not exist.",
                    "Beginner-Friendly Explanation: `a` adds new information after what is already in the file."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Append syntax.",
                            code: `with open("log.txt", "a", encoding="utf-8") as file:
    file.write("New event\\n")`,
                            explanations: [
                                "`a` selects append mode.",
                                "Existing contents remain.",
                                "The new string is written at the end."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Appending log entries.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `# Add a new line to the existing log.
with open("log.txt", "a", encoding="utf-8") as file:
    file.write("User logged in\\n")`,
                                explanations: [
                                    "The log is opened in append mode.",
                                    "The existing entries remain.",
                                    "A new line is added at the end."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `No console output.

Possible log.txt contents:
Application started
User logged in`,
                            explanations: [
                                "The second line is appended rather than replacing the first line."
                            ]
                        },
                        explanations: [
                            "Append mode is commonly used by simple logging systems and audit trails."
                        ]
                    }
                ],
                commonCases: [
                    "Log files.",
                    "Event histories.",
                    "Simple audit records."
                ]
            },

            {
                title: "Exclusive Creation - x",
                definitions: [
                    "Core Definition: `x` opens a file for exclusive creation and fails if the file already exists.",
                    "Technical Definition: Exclusive creation provides a create-only operation that raises FileExistsError when the specified path already exists.",
                    "Beginner-Friendly Explanation: `x` means 'create this file, but do not overwrite an existing one.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Exclusive-create syntax.",
                            code: `with open("newfile.txt", "x", encoding="utf-8") as file:
    file.write("Created once")`,
                            explanations: [
                                "If the file does not exist, it is created.",
                                "If the file already exists, FileExistsError is raised."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Create a file only if absent.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `try:
    # Create the file only if it does not exist.
    with open("unique.txt", "x", encoding="utf-8") as file:
        file.write("Created safely")
except FileExistsError:
    # Handle the already-existing file.
    print("File already exists.")`,
                                explanations: [
                                    "x mode attempts exclusive creation.",
                                    "FileExistsError is caught when the file already exists.",
                                    "The program reports the conflict instead of overwriting the file."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `File already exists.`,
                            explanations: [
                                "This output occurs when unique.txt was already present before execution."
                            ]
                        },
                        explanations: [
                            "Use x when preserving existing files is a correctness requirement."
                        ]
                    }
                ],
                commonCases: [
                    "Generating uniquely named outputs.",
                    "Creating marker files.",
                    "Preventing accidental replacement of user-generated content."
                ]
            },

            {
                title: "Update Mode - +",
                definitions: [
                    "Core Definition: `+` modifies a basic access mode so that both reading and writing are permitted.",
                    "Technical Definition: Modes such as `r+`, `w+`, and `a+` combine update semantics with the underlying read/write, truncation, or append behavior.",
                    "Beginner-Friendly Explanation: Adding `+` means you want to both read and write the same file."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Read/write update mode.",
                            code: `with open("data.txt", "r+", encoding="utf-8") as file:
    content = file.read()`,
                            explanations: [
                                "`r+` allows both reading and writing.",
                                "The existing file must exist.",
                                "The initial position is at the beginning."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Read and then append through an update stream.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `with open("data.txt", "r+", encoding="utf-8") as file:
    # Read the existing content.
    content = file.read()

    # Move to the end of the file.
    file.seek(0, 2)

    # Append new content.
    file.write("\\nNew entry")

    print(content)`,
                                explanations: [
                                    "r+ permits both operations.",
                                    "read() consumes the existing content.",
                                    "seek(0, 2) moves to the end.",
                                    "write() adds the new entry.",
                                    "The original content is printed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Original content`,
                            explanations: [
                                "The terminal output is the content that existed before the new line was written."
                            ]
                        },
                        explanations: [
                            "Update modes require careful control of the file position, especially when reads and writes are mixed."
                        ]
                    }
                ],
                commonCases: [
                    "Direct file editing.",
                    "Fixed-position record manipulation.",
                    "Advanced file-processing utilities."
                ]
            },

            {
                title: "Text and Binary Mode",
                definitions: [
                    "Core Definition: Text mode processes character data while binary mode processes raw bytes.",
                    "Technical Definition: Text I/O returns and accepts str values and performs encoding/decoding and newline processing; binary I/O returns and accepts bytes-like data and does not take an encoding parameter.",
                    "Beginner-Friendly Explanation: Text mode is for readable characters; binary mode is for raw data such as images, PDFs, and executable files."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Text mode.",
                            code: `with open("message.txt", "r", encoding="utf-8") as file:
    text = file.read()`,
                            explanations: [
                                "The result is a Python string.",
                                "UTF-8 is used for decoding."
                            ]
                        },
                        {
                            description: "Binary mode.",
                            code: `with open("image.png", "rb") as file:
    data = file.read()`,
                            explanations: [
                                "`b` selects binary mode.",
                                "The result is bytes.",
                                "An encoding argument is not used."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Copy a binary file safely.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `# Open the source image in binary read mode.
with open("source.png", "rb") as source:
    # Open the destination image in binary write mode.
    with open("copy.png", "wb") as destination:
        # Copy the raw bytes.
        destination.write(source.read())

print("Binary file copied.")`,
                                explanations: [
                                    "The source is read as bytes.",
                                    "The destination is opened in binary write mode.",
                                    "The same byte sequence is written without text encoding conversion.",
                                    "A confirmation message is printed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Binary file copied.`,
                            explanations: [
                                "The message confirms that the copy operation completed.",
                                "The destination should contain the same binary content as the source under normal successful execution."
                            ]
                        },
                        explanations: [
                            "Binary mode is essential for data whose bytes must remain unchanged."
                        ]
                    }
                ],
                commonCases: [
                    "Images.",
                    "PDF files.",
                    "Audio and video.",
                    "Compressed archives.",
                    "Executable files."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using w when the intention is append.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `with open("log.txt", "w", encoding="utf-8") as file:\n    file.write("New log entry\\n")`,
                                explanations: [
                                    "w truncates the file before writing.",
                                    "Existing log entries can be lost."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `with open("log.txt", "a", encoding="utf-8") as file:\n    file.write("New log entry\\n")`,
                                explanations: [
                                    "a preserves existing content.",
                                    "The new entry is written at the end."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect the mode first whenever existing content unexpectedly disappears."
                        ]
                    },
                    {
                        description: "Writing strings to a binary stream.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `with open("data.bin", "wb") as file:\n    file.write("Hello")`,
                                explanations: [
                                    "Binary write expects bytes-like data.",
                                    "A str object is incompatible with the binary stream."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `with open("data.bin", "wb") as file:\n    file.write(b"Hello")`,
                                explanations: [
                                    "The b prefix creates a bytes literal.",
                                    "The binary stream accepts bytes."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect the type expected by the file object's mode. Text streams generally use str; binary streams use bytes."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Python Tutorial: File Modes - https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files",
                    "Python Built-in open() - https://docs.python.org/3/library/functions.html#open",
                    "Python I/O Overview - https://docs.python.org/3/library/io.html"
                ]
            }
        ]
    },

    {
        title: "3. Reading Files",
        definitions: [
            "Core Definition: Reading is the process of retrieving data from an opened file into Python.",
            "Technical Definition: File objects expose methods and iteration protocols such as read(), readline(), readlines(), and direct iteration to retrieve text or bytes from the current stream position.",
            "Beginner-Friendly Explanation: Reading means asking Python to get information stored in a file."
        ],
        lists: [
            {
                title: "read()",
                definitions: [
                    "Core Definition: read() returns file data from the current position.",
                    "Technical Definition: file.read(size=-1) reads and returns at most size characters in text mode or bytes in binary mode; with the default size of -1, it reads until EOF.",
                    "Beginner-Friendly Explanation: read() gets some or all of the file's contents."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Read everything.",
                            code: `content = file.read()`,
                            explanations: [
                                "No size is supplied.",
                                "Python reads from the current position through the end of the file."
                            ]
                        },
                        {
                            description: "Read a fixed amount.",
                            code: `chunk = file.read(100)`,
                            explanations: [
                                "Python requests up to 100 characters in text mode or 100 bytes in binary mode.",
                                "The returned value may be shorter when EOF is reached."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Read complete content.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `with open("data.txt", "r", encoding="utf-8") as file:
    content = file.read()

print(content)`,
                                explanations: [
                                    "The file is opened in text mode.",
                                    "read() retrieves all remaining text.",
                                    "The result is printed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Line 1
Line 2
Line 3`,
                            explanations: [
                                "The terminal reproduces the three lines stored in the file."
                            ]
                        },
                        explanations: [
                            "This is appropriate when the complete file is small enough to fit comfortably in memory."
                        ]
                    },
                    {
                        description: "Read a file in chunks.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `with open("data.txt", "r", encoding="utf-8") as file:
    while True:
        chunk = file.read(5)

        if chunk == "":
            break

        print(chunk)`,
                                explanations: [
                                    "Each iteration reads up to five characters.",
                                    "An empty string indicates end-of-file.",
                                    "Each chunk is printed as it is received."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Line 
1
Line 
2
Line 
3`,
                            explanations: [
                                "The exact visual grouping depends on the stored characters because chunks can split lines or words.",
                                "Chunk boundaries are independent of semantic line boundaries."
                            ]
                        },
                        explanations: [
                            "Chunked reading reduces memory usage for large files."
                        ]
                    }
                ],
                commonCases: [
                    "Loading small configuration files.",
                    "Reading complete templates.",
                    "Processing very large files incrementally."
                ]
            },

            {
                title: "readline()",
                definitions: [
                    "Core Definition: readline() reads one line from the current file position.",
                    "Technical Definition: file.readline(size=-1) reads one line, including its line terminator when present, up to an optional size limit.",
                    "Beginner-Friendly Explanation: readline() gets one line at a time."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Read one line.",
                            code: `line = file.readline()`,
                            explanations: [
                                "The method starts at the current position.",
                                "It returns the next line, normally including its newline character."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Read two lines explicitly.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `with open("data.txt", "r", encoding="utf-8") as file:
    first = file.readline()
    second = file.readline()

    print(first.strip())
    print(second.strip())`,
                                explanations: [
                                    "The first readline retrieves the first line.",
                                    "The second retrieves the next line.",
                                    "strip() removes surrounding whitespace including the newline."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Line 1
Line 2`,
                            explanations: [
                                "The two lines are printed without their original trailing newline characters."
                            ]
                        },
                        explanations: [
                            "Use readline() when explicit line-by-line control is required."
                        ]
                    }
                ],
                commonCases: [
                    "Reading headers.",
                    "Parsing line-oriented formats.",
                    "Building custom line-by-line parsers."
                ]
            },

            {
                title: "readlines()",
                definitions: [
                    "Core Definition: readlines() returns the remaining lines as a list.",
                    "Technical Definition: file.readlines(hint=-1) reads lines from the current position and returns them in a list, preserving line terminators where present.",
                    "Beginner-Friendly Explanation: readlines() gets the remaining lines and places them into a Python list."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Read all remaining lines.",
                            code: `lines = file.readlines()`,
                            explanations: [
                                "The returned value is a list.",
                                "Each item represents one line."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Read lines into a list.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `with open("data.txt", "r", encoding="utf-8") as file:
    lines = file.readlines()

print(lines)`,
                                explanations: [
                                    "readlines() collects all remaining lines.",
                                    "The list is printed using Python's list representation."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `['Line 1\\n', 'Line 2\\n', 'Line 3\\n']`,
                            explanations: [
                                "Each line is stored as a separate string.",
                                "The newline character is preserved when the source file contains it."
                            ]
                        },
                        explanations: [
                            "This approach is convenient when you need list operations but is less suitable for extremely large files."
                        ]
                    }
                ],
                commonCases: [
                    "Small line-oriented files.",
                    "Text filtering and list transformations.",
                    "Programs that require indexed line access."
                ]
            },

            {
                title: "Iterating Over a File",
                definitions: [
                    "Core Definition: A file object can be iterated directly to obtain lines sequentially.",
                    "Technical Definition: Text file objects implement the iterator protocol so that iteration yields lines efficiently without requiring all lines to be loaded into a list first.",
                    "Beginner-Friendly Explanation: You can use a file directly in a for loop to process one line at a time."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Direct iteration syntax.",
                            code: `with open("data.txt", "r", encoding="utf-8") as file:
    for line in file:
        print(line.strip())`,
                            explanations: [
                                "The file object supplies one line per iteration.",
                                "strip() removes the line terminator for cleaner output.",
                                "The loop continues until EOF."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Count lines matching a condition.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `count = 0

with open("data.txt", "r", encoding="utf-8") as file:
    for line in file:
        if "Python" in line:
            count += 1

print("Matching lines:", count)`,
                                explanations: [
                                    "The file is processed one line at a time.",
                                    "The condition checks whether Python appears in each line.",
                                    "count increases when a match is found.",
                                    "The final count is printed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Matching lines: 2`,
                            explanations: [
                                "The file used for this example contains two lines containing the word Python."
                            ]
                        },
                        explanations: [
                            "Direct iteration is generally preferred for straightforward sequential line processing."
                        ]
                    }
                ],
                commonCases: [
                    "Log analysis.",
                    "Large CSV-like text processing.",
                    "Searching lines for patterns."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Printing newline-containing lines with extra blank lines.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `with open("data.txt", "r", encoding="utf-8") as file:
    for line in file:
        print(line)`,
                                explanations: [
                                    "The line normally already contains a newline.",
                                    "print() adds another newline."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `with open("data.txt", "r", encoding="utf-8") as file:
    for line in file:
        print(line, end="")`,
                                explanations: [
                                    "print() does not add a second line terminator.",
                                    "The file's existing newline is preserved."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect whether the data already contains `\\n` before deciding whether print() should add another terminator."
                        ]
                    },
                    {
                        description: "Reading the entire huge file unnecessarily.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `with open("huge.log", "r", encoding="utf-8") as file:
    data = file.read()

for line in data.splitlines():
    print(line)`,
                                explanations: [
                                    "read() loads the complete file into memory.",
                                    "splitlines() creates additional in-memory structures.",
                                    "This can cause excessive memory usage."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `with open("huge.log", "r", encoding="utf-8") as file:
    for line in file:
        print(line, end="")`,
                                explanations: [
                                    "The file is processed incrementally.",
                                    "Only a limited amount of data must be active at a time."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: determine whether memory consumption grows with file size and replace whole-file loading with streaming iteration when appropriate."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Python Tutorial: Reading and Writing Files - https://docs.python.org/3/tutorial/inputoutput.html#methods-of-file-objects",
                    "Python I/O Documentation - https://docs.python.org/3/library/io.html",
                    "Python Built-in open() - https://docs.python.org/3/library/functions.html#open"
                ]
            }
        ]
    },

    {
        title: "4. Writing and Modifying Files",
        definitions: [
            "Core Definition: Writing and modifying files means transferring Python data to a file or changing file content through an appropriate stream position and mode.",
            "Technical Definition: File objects provide write(), writelines(), seek(), truncate(), and related methods for text and binary output and stream-position management.",
            "Beginner-Friendly Explanation: Writing stores information in a file, while modifying means changing where or how information is stored."
        ],
        lists: [
            {
                title: "write()",
                definitions: [
                    "Core Definition: write() writes one string or bytes-like value to a writable file object.",
                    "Technical Definition: file.write(data) writes the supplied data and returns the number of characters or bytes written.",
                    "Beginner-Friendly Explanation: write() puts text or raw bytes into the file."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Text write.",
                            code: `file.write("Hello Python")`,
                            explanations: [
                                "The string is written to the text stream.",
                                "The method returns the number of characters written."
                            ]
                        },
                        {
                            description: "Binary write.",
                            code: `file.write(b"Hello Python")`,
                            explanations: [
                                "The bytes object is written to a binary stream.",
                                "The method returns the number of bytes written."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Write multiple lines.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `with open("report.txt", "w", encoding="utf-8") as file:
    file.write("Report Title\\n")
    file.write("Total: 100\\n")
    file.write("Status: Complete\\n")`,
                                explanations: [
                                    "The file is opened in replacement mode.",
                                    "Each write() stores one line.",
                                    "Explicit newline characters separate the lines."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `No console output.

Contents of report.txt:
Report Title
Total: 100
Status: Complete`,
                            explanations: [
                                "Each newline creates a separate line in the resulting text file."
                            ]
                        },
                        explanations: [
                            "write() is deterministic and direct; the programmer controls exactly what characters are stored."
                        ]
                    }
                ],
                commonCases: [
                    "Generating reports.",
                    "Creating configuration files.",
                    "Producing textual exports."
                ]
            },

            {
                title: "writelines()",
                definitions: [
                    "Core Definition: writelines() writes an iterable of strings to a text stream.",
                    "Technical Definition: file.writelines(lines) writes each string from the iterable without automatically inserting separators or newlines.",
                    "Beginner-Friendly Explanation: writelines() writes many strings at once, but you must include newline characters if you want separate lines."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Write multiple lines.",
                            code: `lines = ["A\\n", "B\\n", "C\\n"]

with open("letters.txt", "w", encoding="utf-8") as file:
    file.writelines(lines)`,
                            explanations: [
                                "The list contains three strings.",
                                "Each string already has its newline.",
                                "writelines() writes the strings in sequence."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Write a list of lines.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `lines = [
    "First line\\n",
    "Second line\\n",
    "Third line\\n"
]

with open("lines.txt", "w", encoding="utf-8") as file:
    file.writelines(lines)

print("Lines written.")`,
                                explanations: [
                                    "The list contains newline-terminated strings.",
                                    "writelines() writes all elements.",
                                    "The confirmation is printed to the terminal."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Lines written.`,
                            explanations: [
                                "The terminal output is only the confirmation message.",
                                "The actual lines are stored in lines.txt."
                            ]
                        },
                        explanations: [
                            "writelines() is useful when the lines have already been prepared as an iterable."
                        ]
                    }
                ],
                commonCases: [
                    "Writing processed line collections.",
                    "Exporting lists of text records."
                ]
            },

            {
                title: "tell() and seek()",
                definitions: [
                    "Core Definition: tell() reports the current stream position, while seek() changes the stream position.",
                    "Technical Definition: File objects expose position-management methods that enable random access within seekable streams.",
                    "Beginner-Friendly Explanation: tell() tells you where you are in the file, and seek() moves you somewhere else."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General seek syntax.",
                            code: `file.seek(offset, whence=0)`,
                            explanations: [
                                "`offset` specifies the relative position adjustment.",
                                "`whence=0` means relative to the beginning.",
                                "`whence=1` means relative to the current position where supported by the stream semantics.",
                                "`whence=2` means relative to the end."
                            ]
                        },
                        {
                            description: "Beginning of file.",
                            code: `file.seek(0)`,
                            explanations: [
                                "This moves the stream position to the beginning."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Read, reposition, and reread.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `with open("data.txt", "r", encoding="utf-8") as file:
    first = file.read(5)

    print("First:", first)
    print("Position:", file.tell())

    file.seek(0)

    again = file.read(5)
    print("Again:", again)`,
                                explanations: [
                                    "The first five characters are read.",
                                    "tell() reports the updated position.",
                                    "seek(0) returns to the beginning.",
                                    "The same five characters are read again."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `First: Hello
Position: 5
Again: Hello`,
                            explanations: [
                                "The position is 5 after reading five characters in this simple ASCII example.",
                                "seek(0) resets the position to the beginning.",
                                "The second read therefore returns the same text."
                            ]
                        },
                        explanations: [
                            "Use seek() carefully in text streams, especially when Unicode encoding and multibyte representations are involved."
                        ]
                    }
                ],
                commonCases: [
                    "Random-access binary processing.",
                    "Re-reading headers.",
                    "File parsers requiring explicit position control."
                ]
            },

            {
                title: "truncate()",
                definitions: [
                    "Core Definition: truncate() changes the file size by cutting off content after a specified position.",
                    "Technical Definition: file.truncate(size=None) resizes the underlying file to the specified size or to the current stream position when size is omitted.",
                    "Beginner-Friendly Explanation: truncate() shortens a file by removing data after a certain point."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Truncate at current position.",
                            code: `file.truncate()`,
                            explanations: [
                                "The file is reduced to the current stream position."
                            ]
                        },
                        {
                            description: "Truncate to an explicit size.",
                            code: `file.truncate(10)`,
                            explanations: [
                                "The resulting file size becomes 10 bytes or the appropriate stream unit according to the API semantics."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Remove trailing data.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `with open("temp.txt", "w+", encoding="utf-8") as file:
    file.write("ABCDEFGHIJ")

    # Move to position 5.
    file.seek(5)

    # Keep only the first five characters.
    file.truncate()

    file.seek(0)
    print(file.read())`,
                                explanations: [
                                    "Ten characters are initially written.",
                                    "The pointer moves to position five.",
                                    "truncate() removes everything after that point.",
                                    "The pointer returns to the beginning for verification."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `ABCDE`,
                            explanations: [
                                "Only the first five characters remain after truncation."
                            ]
                        },
                        explanations: [
                            "This operation should be used only when data loss is intentional."
                        ]
                    }
                ],
                commonCases: [
                    "Finalizing fixed-length output.",
                    "Removing unwanted trailing file content."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Assuming write() inserts new lines.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `with open("data.txt", "w", encoding="utf-8") as file:
    file.write("A")
    file.write("B")`,
                                explanations: [
                                    "write() writes exactly the supplied characters.",
                                    "No newline is inserted between A and B."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `with open("data.txt", "w", encoding="utf-8") as file:
    file.write("A\\n")
    file.write("B\\n")`,
                                explanations: [
                                    "Explicit newline characters create separate lines."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect the exact string passed to write()."
                        ]
                    },
                    {
                        description: "Overwriting the wrong location after seek().",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `with open("data.txt", "r+", encoding="utf-8") as file:
    file.seek(0)
    file.write("NEW")`,
                                explanations: [
                                    "Writing begins at the beginning.",
                                    "Existing characters can be overwritten."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `with open("data.txt", "r+", encoding="utf-8") as file:
    file.seek(0, 2)
    file.write("NEW")`,
                                explanations: [
                                    "The position is moved to the end before writing.",
                                    "The existing content is therefore preserved in this workflow."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: print or inspect tell() before a write operation when random access is involved."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Python Tutorial: Methods of File Objects - https://docs.python.org/3/tutorial/inputoutput.html#methods-of-file-objects",
                    "Python I/O Documentation - https://docs.python.org/3/library/io.html"
                ]
            }
        ]
    },

    {
        title: "5. Character Encoding and Newline Handling",
        definitions: [
            "Core Definition: Encoding and newline handling determine how textual characters are converted to bytes and how line endings are interpreted or produced.",
            "Technical Definition: Python text I/O decodes bytes into str objects when reading and encodes str objects into bytes when writing according to the selected encoding; newline controls translation and interpretation of line boundaries.",
            "Beginner-Friendly Explanation: Encoding helps Python understand characters correctly, while newline handling determines how lines are separated."
        ],
        lists: [
            {
                title: "UTF-8 Encoding",
                definitions: [
                    "Core Definition: UTF-8 is a Unicode encoding commonly used for interoperable text files.",
                    "Technical Definition: When text files are opened with `encoding=\"utf-8\"`, Python uses UTF-8 to encode strings for output or decode bytes for input.",
                    "Beginner-Friendly Explanation: UTF-8 lets files store characters from many writing systems in a widely supported format."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Specify UTF-8 while reading.",
                            code: `with open("message.txt", "r", encoding="utf-8") as file:
    text = file.read()`,
                            explanations: [
                                "UTF-8 is explicitly declared.",
                                "Python decodes the file's bytes into a Python string."
                            ]
                        },
                        {
                            description: "Specify UTF-8 while writing.",
                            code: `with open("message.txt", "w", encoding="utf-8") as file:
    file.write("Café 日本語")`,
                            explanations: [
                                "The string contains non-ASCII characters.",
                                "UTF-8 encodes the characters before storage."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Write and read Unicode text.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `message = "Hello, café, 世界"

# Write Unicode text as UTF-8.
with open("unicode.txt", "w", encoding="utf-8") as file:
    file.write(message)

# Read the same UTF-8 text.
with open("unicode.txt", "r", encoding="utf-8") as file:
    result = file.read()

print(result)`,
                                explanations: [
                                    "The original string contains accented and East Asian characters.",
                                    "The writer uses UTF-8.",
                                    "The reader uses the same encoding.",
                                    "The original text is reconstructed correctly."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Hello, café, 世界`,
                            explanations: [
                                "The decoded text matches the original Unicode string."
                            ]
                        },
                        explanations: [
                            "The key principle is symmetry: encode and decode using a compatible character encoding."
                        ]
                    }
                ],
                commonCases: [
                    "Multilingual applications.",
                    "CSV and JSON interchange.",
                    "Configuration files.",
                    "Internationalized text processing."
                ]
            },

            {
                title: "newline Parameter",
                definitions: [
                    "Core Definition: The newline parameter controls how newline characters are handled by text I/O.",
                    "Technical Definition: open() accepts a newline parameter that controls universal newline translation and the recognition or preservation of line endings in text mode.",
                    "Beginner-Friendly Explanation: newline controls how Python treats different line-ending styles such as LF and CRLF."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Default newline behavior.",
                            code: `with open("data.txt", "r", encoding="utf-8", newline=None) as file:\n    text = file.read()`,
                            explanations: [
                                "`newline=None` enables universal newline handling in text mode.",
                                "Common line-ending conventions can be translated appropriately on input."
                            ]
                        },
                        {
                            description: "Preserve newline distinctions.",
                            code: `with open("data.txt", "r", encoding="utf-8", newline="") as file:\n    text = file.read()`,
                            explanations: [
                                "`newline=\"\"` enables universal newline mode while returning line endings untranslated."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Cross-platform text file processing.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `with open("cross_platform.txt", "w", encoding="utf-8", newline="\\n") as file:
    file.write("Line 1\\n")
    file.write("Line 2\\n")

print("File created.")`,
                                explanations: [
                                    "The writer explicitly requests newline translation behavior.",
                                    "The strings contain LF line terminators.",
                                    "The program confirms file creation."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `File created.`,
                            explanations: [
                                "The output is independent of the actual file newline representation because the program prints only a status message."
                            ]
                        },
                        explanations: [
                            "Explicit newline handling is useful when interoperability with tools expecting a particular line-ending convention matters."
                        ]
                    }
                ],
                commonCases: [
                    "Cross-platform file generation.",
                    "CSV processing.",
                    "Text normalization tools."
                ]
            },

            {
                title: "Encoding Errors",
                definitions: [
                    "Core Definition: Encoding errors occur when bytes cannot be decoded using the selected encoding or text cannot be represented during encoding.",
                    "Technical Definition: Python's text I/O supports an `errors` parameter controlling error-handling strategies such as strict, ignore, replace, and other registered handlers.",
                    "Beginner-Friendly Explanation: An encoding error happens when Python cannot correctly translate between stored bytes and text characters."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Explicit strict decoding.",
                            code: `with open("data.txt", "r", encoding="utf-8", errors="strict") as file:
    text = file.read()`,
                            explanations: [
                                "`strict` causes decoding errors to be reported rather than silently ignored."
                            ]
                        },
                        {
                            description: "Replacement strategy.",
                            code: `with open("data.txt", "r", encoding="utf-8", errors="replace") as file:
    text = file.read()`,
                            explanations: [
                                "Invalid byte sequences are replaced rather than causing immediate failure.",
                                "The resulting text may contain replacement characters."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Handle malformed text safely for inspection.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `try:
    with open("possibly_invalid.txt", "r", encoding="utf-8") as file:
        content = file.read()
        print(content)
except UnicodeDecodeError as error:
    print("Encoding error:", error)`,
                                explanations: [
                                    "The program attempts strict UTF-8 decoding.",
                                    "If invalid byte sequences are encountered, UnicodeDecodeError is caught.",
                                    "The exception is reported instead of silently corrupting the content."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Encoding error: 'utf-8' codec can't decode ...`,
                            explanations: [
                                "The exact error text depends on the malformed bytes in the file."
                            ]
                        },
                        explanations: [
                            "For production systems, determine the correct source encoding rather than automatically using ignore."
                        ]
                    }
                ],
                commonCases: [
                    "Legacy text files.",
                    "Imported datasets from unknown systems.",
                    "Cross-system data exchange."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Reading a non-UTF-8 file as UTF-8.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `with open("legacy.txt", "r", encoding="utf-8") as file:
    print(file.read())`,
                                explanations: [
                                    "The file may use a different encoding.",
                                    "Python can raise UnicodeDecodeError when the bytes are invalid under UTF-8."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `with open("legacy.txt", "r", encoding="cp1252") as file:
    print(file.read())`,
                                explanations: [
                                    "The example uses the encoding actually used by the file.",
                                    "The correct encoding must be determined from the file's source rather than guessed arbitrarily."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: identify the producing system and its encoding specification before changing the Python code."
                        ]
                    },
                    {
                        description: "Mixing bytes and strings.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `with open("data.bin", "wb") as file:
    file.write("hello")`,
                                explanations: [
                                    "The binary stream expects bytes-like input.",
                                    "str and bytes are different Python types."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `with open("data.bin", "wb") as file:
    file.write("hello".encode("utf-8"))`,
                                explanations: [
                                    "The string is explicitly encoded into UTF-8 bytes.",
                                    "The resulting bytes are valid input to the binary stream."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: use type() or inspect the stream mode when a TypeError appears during file I/O."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Python Built-in open() - https://docs.python.org/3/library/functions.html#open",
                    "Python Unicode HOWTO - https://docs.python.org/3/howto/unicode.html",
                    "Python I/O Documentation - https://docs.python.org/3/library/io.html"
                ]
            }
        ]
    },

    {
        title: "6. File Paths and pathlib",
        definitions: [
            "Core Definition: File paths identify files and directories in a filesystem.",
            "Technical Definition: Python provides pathlib.Path as an object-oriented filesystem path abstraction and os.path for traditional pathname manipulation.",
            "Beginner-Friendly Explanation: A path tells Python where a file or folder is located."
        ],
        lists: [
            {
                title: "pathlib.Path",
                definitions: [
                    "Core Definition: pathlib.Path represents filesystem paths as objects.",
                    "Technical Definition: Path provides methods and operators for constructing, querying, opening, reading, writing, and manipulating filesystem paths in a platform-aware manner.",
                    "Beginner-Friendly Explanation: Path gives you a cleaner Python way to work with file locations than manually building path strings."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Construct a path.",
                            code: `from pathlib import Path

path = Path("data") / "notes.txt"`,
                            explanations: [
                                "Path creates a path object.",
                                "The `/` operator joins path components.",
                                "The resulting path is platform-aware."
                            ]
                        },
                        {
                            description: "Read a text file directly.",
                            code: `from pathlib import Path

text = Path("notes.txt").read_text(encoding="utf-8")`,
                            explanations: [
                                "Path identifies the file.",
                                "read_text() opens, reads, and closes the file.",
                                "UTF-8 is explicitly specified."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Create a directory and file using pathlib.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `from pathlib import Path

# Create a Path object for the directory.
folder = Path("documents")

# Create the directory if it does not exist.
folder.mkdir(exist_ok=True)

# Build the file path.
file_path = folder / "note.txt"

# Write text to the file.
file_path.write_text("Hello pathlib", encoding="utf-8")

# Read the same file.
content = file_path.read_text(encoding="utf-8")

print(content)`,
                                explanations: [
                                    "folder represents the documents directory.",
                                    "mkdir() creates the directory when necessary.",
                                    "The `/` operator constructs note.txt inside the directory.",
                                    "write_text() writes the string.",
                                    "read_text() reads the file back.",
                                    "The result is printed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Hello pathlib`,
                            explanations: [
                                "The same string written to note.txt is read and printed."
                            ]
                        },
                        explanations: [
                            "pathlib combines path construction and common filesystem actions into a cohesive object-oriented API."
                        ]
                    }
                ],
                commonCases: [
                    "Modern application path handling.",
                    "Cross-platform scripts.",
                    "File discovery and directory traversal.",
                    "Small file read/write utilities."
                ]
            },

            {
                title: "Path Existence and Type Checks",
                definitions: [
                    "Core Definition: Path inspection determines whether a filesystem entry exists and what kind of entry it is.",
                    "Technical Definition: Path provides methods such as exists(), is_file(), and is_dir() for querying filesystem state.",
                    "Beginner-Friendly Explanation: These methods let Python check whether something exists and whether it is a file or folder."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Common path checks.",
                            code: `path.exists()
path.is_file()
path.is_dir()`,
                            explanations: [
                                "exists() checks whether the path exists.",
                                "is_file() checks whether the path refers to a regular file.",
                                "is_dir() checks whether the path refers to a directory."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Check a file before reading.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `from pathlib import Path

path = Path("data.txt")

if path.is_file():
    print("File exists.")
else:
    print("File not found.")`,
                                explanations: [
                                    "A Path object identifies data.txt.",
                                    "is_file() determines whether the path currently refers to a regular file.",
                                    "The corresponding message is printed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `File exists.`,
                            explanations: [
                                "The output assumes data.txt exists as a regular file."
                            ]
                        },
                        explanations: [
                            "Use state checks for user-facing validation, while still considering exceptions for the actual operation."
                        ]
                    }
                ],
                commonCases: [
                    "Input validation.",
                    "Conditional file processing.",
                    "Directory traversal."
                ]
            },

            {
                title: "Directory Creation and Traversal",
                definitions: [
                    "Core Definition: Directory handling creates and explores filesystem folders.",
                    "Technical Definition: pathlib provides mkdir(), iterdir(), glob(), and rglob() for creating directories and traversing matching filesystem entries.",
                    "Beginner-Friendly Explanation: Python can create folders and search through their contents."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Create nested directories.",
                            code: `Path("reports/2026/january").mkdir(parents=True, exist_ok=True)`,
                            explanations: [
                                "`parents=True` permits creation of missing parent directories.",
                                "`exist_ok=True` avoids an exception if the directory already exists."
                            ]
                        },
                        {
                            description: "Find Python files recursively.",
                            code: `for path in Path(".").rglob("*.py"):
    print(path)`,
                            explanations: [
                                "rglob() searches recursively.",
                                "`*.py` matches Python source files.",
                                "Each result is a Path object."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Find all Python files in a project.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `from pathlib import Path

# Start in the current directory.
root = Path(".")

# Search recursively for Python files.
for path in root.rglob("*.py"):
    print(path)`,
                                explanations: [
                                    "The starting Path is the current directory.",
                                    "rglob() recursively searches descendants.",
                                    "Each matching .py file is printed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `main.py
src/app.py
src/utils/helpers.py`,
                            explanations: [
                                "The exact paths depend on the project's filesystem."
                            ]
                        },
                        explanations: [
                            "This is useful for scripts that need to process many files without manually enumerating directories."
                        ]
                    }
                ],
                commonCases: [
                    "Batch-processing source files.",
                    "Searching image collections.",
                    "Project file discovery."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Building paths with hard-coded separators.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `path = "data\\\\reports\\\\summary.txt"`,
                                explanations: [
                                    "The source embeds platform-specific separators.",
                                    "Hard-coded paths can reduce portability and readability."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `from pathlib import Path

path = Path("data") / "reports" / "summary.txt"`,
                                explanations: [
                                    "Path joins components in a platform-aware way.",
                                    "The code is clearer and more portable."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect path construction whenever code works on one operating system but fails on another."
                        ]
                    },
                    {
                        description: "Assuming an existence check guarantees the next operation will succeed.",
                        codeExamples: [
                            {
                                description: "Fragile",
                                code: `from pathlib import Path

path = Path("data.txt")

if path.exists():
    print(path.read_text())`,
                                explanations: [
                                    "The file can be deleted or changed after exists() but before read_text().",
                                    "Filesystem state can change between operations."
                                ]
                            },
                            {
                                description: "More robust",
                                code: `from pathlib import Path

path = Path("data.txt")

try:
    print(path.read_text(encoding="utf-8"))
except FileNotFoundError:
    print("The file disappeared before it could be read.")`,
                                explanations: [
                                    "The actual operation is protected by exception handling.",
                                    "The code handles the race more robustly."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: treat checks as informational and use exception handling to protect the operation itself."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Python pathlib Documentation - https://docs.python.org/3/library/pathlib.html",
                    "Python File and Directory Access - https://docs.python.org/3/library/filesys.html",
                    "Python os.path Documentation - https://docs.python.org/3/library/os.path.html"
                ]
            }
        ]
    },

    {
        title: "7. Exception Handling for File Operations",
        definitions: [
            "Core Definition: File-operation exception handling is the process of detecting and responding to errors that occur while accessing filesystem resources.",
            "Technical Definition: Python exposes OSError and specialized subclasses such as FileNotFoundError, FileExistsError, PermissionError, IsADirectoryError, NotADirectoryError, and UnicodeDecodeError for filesystem and text-I/O failures.",
            "Beginner-Friendly Explanation: File operations can fail, so Python provides exceptions that let a program respond instead of crashing unexpectedly."
        ],
        lists: [
            {
                title: "FileNotFoundError",
                definitions: [
                    "Core Definition: FileNotFoundError indicates that a requested filesystem path could not be found when an operation required it.",
                    "Technical Definition: FileNotFoundError is an OSError subclass raised when a file or directory is requested but does not exist, subject to the operation's semantics.",
                    "Beginner-Friendly Explanation: Python cannot find the file or folder you asked for."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Handle a missing file.",
                            code: `try:
    with open("missing.txt", "r", encoding="utf-8") as file:
        print(file.read())
except FileNotFoundError:
    print("Input file does not exist.")`,
                            explanations: [
                                "The read operation is attempted.",
                                "A missing path raises FileNotFoundError.",
                                "The exception handler prints a controlled message."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Gracefully report a missing input.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `from pathlib import Path

path = Path("input.txt")

try:
    text = path.read_text(encoding="utf-8")
    print(text)
except FileNotFoundError:
    print("Please create input.txt before running the program.")`,
                                explanations: [
                                    "Path.read_text() performs the file operation.",
                                    "If the file does not exist, FileNotFoundError is caught.",
                                    "The user receives an actionable message."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Please create input.txt before running the program.`,
                            explanations: [
                                "This output occurs when input.txt is missing."
                            ]
                        },
                        explanations: [
                            "Exception handling is preferable to allowing an expected missing-file condition to terminate the program without explanation."
                        ]
                    }
                ],
                commonCases: [
                    "User-supplied file paths.",
                    "Configuration loading.",
                    "Optional input files."
                ]
            },

            {
                title: "FileExistsError",
                definitions: [
                    "Core Definition: FileExistsError indicates that an operation requiring nonexistence encountered an existing filesystem entry.",
                    "Technical Definition: FileExistsError is an OSError subclass typically produced by exclusive file creation or directory creation under conditions where existence is considered an error.",
                    "Beginner-Friendly Explanation: Python tried to create something that is already there."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Handle exclusive creation conflicts.",
                            code: `try:
    with open("unique.txt", "x", encoding="utf-8") as file:
        file.write("Data")
except FileExistsError:
    print("The file already exists.")`,
                            explanations: [
                                "x requests exclusive creation.",
                                "An existing path causes FileExistsError.",
                                "The handler responds without overwriting."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Safely create a unique report.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `try:
    with open("final_report.txt", "x", encoding="utf-8") as file:
        file.write("Final Report")
    print("Report created.")
except FileExistsError:
    print("A report with this name already exists.")`,
                                explanations: [
                                    "The program uses x mode to protect the existing file.",
                                    "The appropriate status message is printed depending on the state."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `A report with this name already exists.`,
                            explanations: [
                                "This output occurs when final_report.txt is already present."
                            ]
                        },
                        explanations: [
                            "This pattern protects user data from accidental replacement."
                        ]
                    }
                ],
                commonCases: [
                    "Unique output generation.",
                    "Marker-file creation.",
                    "First-run initialization."
                ]
            },

            {
                title: "PermissionError",
                definitions: [
                    "Core Definition: PermissionError indicates that the operating system refused an operation because the process lacked sufficient permission.",
                    "Technical Definition: PermissionError is an OSError subclass used for access-control failures during filesystem or related operating-system operations.",
                    "Beginner-Friendly Explanation: The program found the file but is not allowed to perform the requested operation."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Handle a permission failure.",
                            code: `try:
    with open("/protected/data.txt", "w", encoding="utf-8") as file:
        file.write("Test")
except PermissionError:
    print("Permission denied.")`,
                            explanations: [
                                "The program attempts a write operation.",
                                "The operating system may reject it.",
                                "PermissionError is caught."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Report a denied write.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `from pathlib import Path

path = Path("protected.txt")

try:
    path.write_text("Sensitive data", encoding="utf-8")
except PermissionError:
    print("The current process cannot write to this location.")`,
                                explanations: [
                                    "write_text() performs the actual file operation.",
                                    "PermissionError is caught if the operating system denies access.",
                                    "The message explains the class of failure."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `The current process cannot write to this location.`,
                            explanations: [
                                "The message appears only when the write is denied."
                            ]
                        },
                        explanations: [
                            "Permission errors are environment-dependent and should be diagnosed using actual filesystem permissions and deployment configuration."
                        ]
                    }
                ],
                commonCases: [
                    "Protected directories.",
                    "Read-only filesystems.",
                    "Server deployment environments."
                ]
            },

            {
                title: "OSError and Exception Hierarchy",
                definitions: [
                    "Core Definition: OSError is the broad base exception class for many operating-system-related errors.",
                    "Technical Definition: Python defines a hierarchy of OSError subclasses corresponding to specific operating-system failures, enabling precise or broad exception handling.",
                    "Beginner-Friendly Explanation: OSError is a general file/system error, while its subclasses describe more specific problems."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Broad OSError handling.",
                            code: `try:
    with open("data.txt", "r", encoding="utf-8") as file:
        print(file.read())
except OSError as error:
    print("Filesystem error:", error)`,
                            explanations: [
                                "OSError catches many operating-system-level failures.",
                                "The exception object contains diagnostic information."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Handle generic filesystem failures.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `try:
    with open("data.txt", "r", encoding="utf-8") as file:
        content = file.read()
        print(content)
except OSError as error:
    print("Filesystem operation failed.")
    print("Details:", error)`,
                                explanations: [
                                    "The file operation is enclosed in try.",
                                    "Any applicable OSError subclass is caught.",
                                    "The error is displayed for diagnosis."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Filesystem operation failed.
Details: [operating-system-specific message]`,
                            explanations: [
                                "The exact diagnostic depends on the filesystem failure."
                            ]
                        },
                        explanations: [
                            "This is useful at application boundaries where multiple low-level filesystem errors require the same high-level response."
                        ]
                    }
                ],
                commonCases: [
                    "Application-level file-service wrappers.",
                    "Batch-processing pipelines.",
                    "Robust command-line utilities."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using a broad exception and hiding useful diagnostics.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `try:
    with open("data.txt", "r", encoding="utf-8") as file:
        print(file.read())
except Exception:
    print("Something went wrong.")`,
                                explanations: [
                                    "The handler catches unrelated programming errors in addition to file errors.",
                                    "The actual cause is discarded."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `try:
    with open("data.txt", "r", encoding="utf-8") as file:
        print(file.read())
except FileNotFoundError:
    print("The input file is missing.")
except PermissionError:
    print("Access to the file was denied.")`,
                                explanations: [
                                    "Specific expected failures are handled separately.",
                                    "Each message reflects a distinct recovery path."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: narrow exception handlers to known failure classes."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Python Built-in Exceptions - https://docs.python.org/3/library/exceptions.html",
                    "Python OSError Documentation - https://docs.python.org/3/library/exceptions.html#OSError",
                    "Python Tutorial: Errors and Exceptions - https://docs.python.org/3/tutorial/errors.html"
                ]
            }
        ]
    },

    {
        title: "8. Advanced and Related File Operations",
        definitions: [
            "Core Definition: Advanced file handling includes filesystem manipulation, copying and moving files, temporary resources, buffering, and structured data processing.",
            "Technical Definition: Python's standard library separates high-level filesystem manipulation across modules such as shutil, tempfile, csv, json, io, and os while keeping ordinary file-object operations centered on open().",
            "Beginner-Friendly Explanation: Python provides additional tools for tasks such as copying files, creating temporary files, and working with structured formats."
        ],
        lists: [
            {
                title: "shutil Copy, Move, and Delete Operations",
                definitions: [
                    "Core Definition: shutil provides high-level operations for copying and moving files and directory trees.",
                    "Technical Definition: The shutil module offers operations such as copy(), copy2(), copytree(), move(), and rmtree() for filesystem manipulation.",
                    "Beginner-Friendly Explanation: shutil provides convenient tools for managing files and folders beyond simply opening them."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Copy a file.",
                            code: `import shutil

shutil.copy("source.txt", "backup.txt")`,
                            explanations: [
                                "shutil is imported.",
                                "copy() copies the source file to the destination."
                            ]
                        },
                        {
                            description: "Move a file.",
                            code: `import shutil

shutil.move("old.txt", "archive/old.txt")`,
                            explanations: [
                                "move() relocates the file to the target location."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Create a backup copy.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `from pathlib import Path
import shutil

source = Path("important.txt")
backup = Path("important_backup.txt")

if source.is_file():
    shutil.copy2(source, backup)
    print("Backup created.")`,
                                explanations: [
                                    "Path checks whether the source exists as a file.",
                                    "copy2() copies the file while attempting to preserve metadata.",
                                    "The confirmation is printed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Backup created.`,
                            explanations: [
                                "The message indicates the backup operation completed without raising an exception."
                            ]
                        },
                        explanations: [
                            "A backup workflow should also consider naming, versioning, atomicity, and failure recovery for critical data."
                        ]
                    }
                ],
                commonCases: [
                    "Backups.",
                    "File archival.",
                    "Deployment scripts.",
                    "Automated file organization."
                ]
            },

            {
                title: "Temporary Files and Directories",
                definitions: [
                    "Core Definition: Temporary files and directories are short-lived filesystem resources intended for intermediate data.",
                    "Technical Definition: tempfile provides secure, high-level creation mechanisms such as NamedTemporaryFile, TemporaryFile, TemporaryDirectory, and related APIs.",
                    "Beginner-Friendly Explanation: tempfile helps create temporary storage without manually inventing random filenames."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Temporary directory.",
                            code: `from tempfile import TemporaryDirectory

with TemporaryDirectory() as directory:
    print(directory)`,
                            explanations: [
                                "TemporaryDirectory creates a temporary directory.",
                                "The with block manages its lifetime.",
                                "The directory is cleaned up after the context ends according to the API's semantics."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Process data in a temporary file.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `from tempfile import NamedTemporaryFile

with NamedTemporaryFile(mode="w+", encoding="utf-8") as file:
    file.write("Temporary data")

    file.seek(0)

    print(file.read())`,
                                explanations: [
                                    "A temporary named file is created.",
                                    "Text is written.",
                                    "seek(0) returns to the beginning.",
                                    "The text is read and printed.",
                                    "The context manager handles resource cleanup."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Temporary data`,
                            explanations: [
                                "The temporary file contains the string written during the context."
                            ]
                        },
                        explanations: [
                            "Temporary resources are useful for intermediate transformations, tests, and staged processing."
                        ]
                    }
                ],
                commonCases: [
                    "Unit tests.",
                    "Intermediate report generation.",
                    "Data conversion pipelines."
                ]
            },

            {
                title: "CSV File Handling",
                definitions: [
                    "Core Definition: CSV handling processes comma-separated or delimiter-based tabular text through the csv module.",
                    "Technical Definition: Python's csv module provides reader, writer, DictReader, and DictWriter abstractions for parsing and generating CSV records while handling quoting and delimiters.",
                    "Beginner-Friendly Explanation: The csv module lets Python work with table-like data stored in text files."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Write a CSV file.",
                            code: `import csv

with open("people.csv", "w", newline="", encoding="utf-8") as file:
    writer = csv.writer(file)

    writer.writerow(["Name", "Age"])
    writer.writerow(["Alice", 30])`,
                            explanations: [
                                "The csv module is imported.",
                                "newline='' is commonly recommended when opening CSV files for writing.",
                                "csv.writer handles CSV formatting.",
                                "Two rows are written."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Write and read CSV records.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import csv

# Write CSV data.
with open("students.csv", "w", newline="", encoding="utf-8") as file:
    writer = csv.writer(file)
    writer.writerow(["Name", "Score"])
    writer.writerow(["Ana", 95])
    writer.writerow(["Ben", 88])

# Read CSV data.
with open("students.csv", "r", newline="", encoding="utf-8") as file:
    reader = csv.reader(file)

    for row in reader:
        print(row)`,
                                explanations: [
                                    "The writer produces structured CSV rows.",
                                    "The reader parses the rows rather than requiring manual splitting.",
                                    "Each parsed row is printed as a list."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `['Name', 'Score']
['Ana', '95']
['Ben', '88']`,
                            explanations: [
                                "CSV values are returned as strings by csv.reader.",
                                "The numeric-looking scores therefore appear as text unless explicitly converted."
                            ]
                        },
                        explanations: [
                            "This demonstrates why structured file formats should be parsed with their dedicated standard-library modules."
                        ]
                    }
                ],
                commonCases: [
                    "Spreadsheet interchange.",
                    "Data analysis input.",
                    "Simple database exports."
                ]
            },

            {
                title: "JSON File Handling",
                definitions: [
                    "Core Definition: JSON file handling stores and retrieves structured data using JSON text.",
                    "Technical Definition: Python's json module serializes Python data structures into JSON-compatible text and deserializes JSON text into Python objects.",
                    "Beginner-Friendly Explanation: JSON lets Python save dictionaries, lists, numbers, strings, and related structured data in a commonly used text format."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Write JSON.",
                            code: `import json

data = {"name": "Alice", "score": 95}

with open("data.json", "w", encoding="utf-8") as file:
    json.dump(data, file, indent=4)`,
                            explanations: [
                                "data is a Python dictionary.",
                                "json.dump() serializes it directly into the opened file.",
                                "indent=4 improves human readability."
                            ]
                        },
                        {
                            description: "Read JSON.",
                            code: `import json

with open("data.json", "r", encoding="utf-8") as file:
    data = json.load(file)

print(data)`,
                            explanations: [
                                "json.load() parses JSON from the file object.",
                                "The resulting Python object is assigned to data."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Persist a configuration dictionary.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `import json

config = {
    "theme": "dark",
    "language": "en",
    "font_size": 14
}

# Save configuration.
with open("config.json", "w", encoding="utf-8") as file:
    json.dump(config, file, indent=4)

# Load configuration.
with open("config.json", "r", encoding="utf-8") as file:
    loaded = json.load(file)

print(loaded["theme"])`,
                                explanations: [
                                    "A dictionary represents application configuration.",
                                    "json.dump() serializes it.",
                                    "json.load() reconstructs the dictionary.",
                                    "The theme value is accessed and printed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `dark`,
                            explanations: [
                                "The value associated with the theme key is dark."
                            ]
                        },
                        explanations: [
                            "JSON is commonly useful where file-based configuration or interoperability with web systems is required."
                        ]
                    }
                ],
                commonCases: [
                    "Application configuration.",
                    "REST API data exchange.",
                    "Persistent structured settings."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Manually parsing CSV with split(',').",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `with open("people.csv", "r", encoding="utf-8") as file:
    for line in file:
        values = line.strip().split(",")
        print(values)`,
                                explanations: [
                                    "Simple split-based parsing does not properly handle quoted commas.",
                                    "Complex CSV syntax can therefore be misinterpreted."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `import csv

with open("people.csv", "r", newline="", encoding="utf-8") as file:
    reader = csv.reader(file)

    for row in reader:
        print(row)`,
                                explanations: [
                                    "The csv module implements CSV parsing rules.",
                                    "Quoted fields and delimiters are handled appropriately."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: use the format-specific standard-library parser whenever the file format has quoting, escaping, or structural rules."
                        ]
                    },
                    {
                        description: "Attempting to JSON-serialize unsupported data directly.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `import json

data = {"values": {1, 2, 3}}

print(json.dumps(data))`,
                                explanations: [
                                    "The set type is not directly JSON serializable.",
                                    "json.dumps() raises TypeError."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `import json

data = {"values": list({1, 2, 3})}

print(json.dumps(data))`,
                                explanations: [
                                    "The set is converted to a JSON-compatible list before serialization."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: identify the unsupported Python type and define an explicit serialization representation."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Python shutil Documentation - https://docs.python.org/3/library/shutil.html",
                    "Python tempfile Documentation - https://docs.python.org/3/library/tempfile.html",
                    "Python csv Documentation - https://docs.python.org/3/library/csv.html",
                    "Python json Documentation - https://docs.python.org/3/library/json.html"
                ]
            }
        ]
    },

    {
        title: "9. File Handling Best-Practice Workflow",
        definitions: [
            "Core Definition: A reliable Python file workflow combines correct path handling, appropriate mode selection, explicit text encoding, context-managed resources, controlled I/O, and targeted exception handling.",
            "Technical Definition: Robust file processing treats filesystem operations as external resource interactions whose availability, permissions, representation, encoding, and lifecycle are not guaranteed by the Python language alone.",
            "Beginner-Friendly Explanation: Good file handling means choosing the correct file, opening it correctly, doing the job safely, closing it properly, and handling possible problems."
        ],
        lists: [
            {
                title: "Recommended Sequential Workflow",
                definitions: [
                    "Core Definition: The sequential file workflow is a repeatable process for safely completing a file operation.",
                    "Technical Definition: A practical workflow consists of path construction, validation when useful, mode and encoding selection, context-managed opening, I/O processing, exception handling, and verification.",
                    "Beginner-Friendly Explanation: Follow the same logical steps every time instead of opening and editing files randomly."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General workflow pattern.",
                            code: `from pathlib import Path

path = Path("data.txt")

try:
    with path.open("r", encoding="utf-8") as file:
        for line in file:
            process(line)
except FileNotFoundError:
    handle_missing_file()
except PermissionError:
    handle_permission_problem()
except OSError:
    handle_other_filesystem_error()`,
                            explanations: [
                                "Path identifies the resource.",
                                "try protects expected filesystem failures.",
                                "with manages the file lifetime.",
                                "UTF-8 makes the intended text encoding explicit.",
                                "Iteration avoids unnecessary whole-file loading.",
                                "Specific exceptions provide targeted recovery."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Robust line-processing application.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `from pathlib import Path

def count_python_lines(path):
    try:
        with path.open("r", encoding="utf-8") as file:
            count = 0

            for line in file:
                if "Python" in line:
                    count += 1

            return count

    except FileNotFoundError:
        print(f"File not found: {path}")
        return None

    except PermissionError:
        print(f"Permission denied: {path}")
        return None

    except OSError as error:
        print(f"Filesystem error: {error}")
        return None


file_path = Path("data.txt")

result = count_python_lines(file_path)

if result is not None:
    print("Matching lines:", result)`,
                                explanations: [
                                    "The function receives a Path object.",
                                    "The file is opened with a context manager.",
                                    "UTF-8 is explicitly selected.",
                                    "The file is processed one line at a time.",
                                    "Specific filesystem exceptions are handled.",
                                    "The caller checks whether a valid result was returned."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Matching lines: 3`,
                            explanations: [
                                "The example assumes data.txt contains three lines containing the word Python."
                            ]
                        },
                        explanations: [
                            "Step 1: Construct the path.",
                            "Step 2: Invoke the file-processing function.",
                            "Step 3: Open the file safely.",
                            "Step 4: Iterate through lines.",
                            "Step 5: Count matching records.",
                            "Step 6: Close the file automatically.",
                            "Step 7: Report the result."
                        ]
                    },
                    {
                        description: "Complete file transformation workflow.",
                        codeExamples: [
                            {
                                description: "Uppercase transformation.",
                                code: `from pathlib import Path

source = Path("input.txt")
destination = Path("output.txt")

try:
    with source.open("r", encoding="utf-8") as source_file:
        with destination.open("w", encoding="utf-8") as destination_file:

            for line in source_file:
                destination_file.write(line.upper())

    print("Transformation complete.")

except FileNotFoundError:
    print("Input file is missing.")

except OSError as error:
    print("File operation failed:", error)`,
                                explanations: [
                                    "The source is opened for reading.",
                                    "The destination is opened for replacement.",
                                    "Each line is transformed independently.",
                                    "The transformed line is written to the destination.",
                                    "The two context managers close their resources automatically.",
                                    "Filesystem failures are reported."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Transformation complete.`,
                            explanations: [
                                "The output is printed after the complete transformation finishes successfully.",
                                "The generated file contains uppercase versions of the input lines."
                            ]
                        },
                        explanations: [
                            "This demonstrates the central file-handling architecture: source path, destination path, controlled modes, streaming, transformation, and exception handling."
                        ]
                    }
                ],
                commonCases: [
                    "ETL pipelines.",
                    "Log processing.",
                    "Report generation.",
                    "Configuration loading and updating.",
                    "Batch file transformations."
                ]
            },

            {
                title: "Security and Data Integrity",
                definitions: [
                    "Core Definition: Secure file handling protects data and system resources from unintended access, modification, disclosure, or destruction.",
                    "Technical Definition: Secure filesystem operations consider path validation, permissions, symlink behavior, race conditions, temporary-resource safety, untrusted filenames, atomic updates, and appropriate serialization formats.",
                    "Beginner-Friendly Explanation: File programs should not blindly trust file names, locations, or contents supplied by users."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Restrict a user-supplied filename to a known directory using Path operations.",
                            code: `from pathlib import Path

base = Path("uploads").resolve()
candidate = (base / user_filename).resolve()

if base in candidate.parents:
    print("Path is inside the upload directory.")
else:
    print("Rejected path.")`,
                            explanations: [
                                "base identifies the intended root directory.",
                                "resolve() creates an absolute normalized path representation.",
                                "The candidate is checked against the intended root.",
                                "The example demonstrates validation rather than blindly opening a user-provided path."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Prevent simple path traversal outside a controlled directory.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `from pathlib import Path

base = Path("uploads").resolve()

user_filename = "../secret.txt"

candidate = (base / user_filename).resolve()

if base in candidate.parents:
    print("Safe path.")
else:
    print("Rejected path.")`,
                                explanations: [
                                    "The base directory is resolved to an absolute path.",
                                    "The attacker-like filename is joined to the base.",
                                    "resolve() produces the candidate's normalized location.",
                                    "The parent relationship is checked.",
                                    "The candidate is rejected when it escapes the intended directory."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Rejected path.`,
                            explanations: [
                                "The candidate resolves outside the uploads directory, so the condition fails."
                            ]
                        },
                        explanations: [
                            "This is an introductory illustration of path validation. High-security systems should use defense-in-depth and account for filesystem race conditions, symlinks, permissions, and application-specific threats."
                        ]
                    }
                ],
                commonCases: [
                    "Web upload directories.",
                    "User-generated filenames.",
                    "Archive extraction workflows.",
                    "Server-side document processing."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Building a file path directly from untrusted input.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `user_filename = input("Filename: ")

with open("uploads/" + user_filename, "r", encoding="utf-8") as file:
    print(file.read())`,
                                explanations: [
                                    "The user controls part of the path.",
                                    "A crafted path may access files outside the intended directory depending on the environment."
                                ]
                            },
                            {
                                description: "Improved",
                                code: `from pathlib import Path

base = Path("uploads").resolve()
candidate = (base / user_filename).resolve()

if base in candidate.parents and candidate.is_file():
    print(candidate.read_text(encoding="utf-8"))
else:
    print("Invalid file path.")`,
                                explanations: [
                                    "The intended root is resolved first.",
                                    "The candidate path is normalized.",
                                    "The code verifies the candidate remains inside the intended directory.",
                                    "The file type is checked before reading."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: log the fully resolved path during development and verify that user-controlled path components remain inside the intended root."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Python Security Considerations - https://docs.python.org/3/library/security_warnings.html",
                    "Python pathlib Documentation - https://docs.python.org/3/library/pathlib.html",
                    "Python tempfile Documentation - https://docs.python.org/3/library/tempfile.html",
                    "Python File and Directory Access - https://docs.python.org/3/library/filesys.html"
                ]
            }
        ]
    },
    {
        title: "10. File Handling Syntax Reference",
        definitions: [
            "Core Definition: The file-handling syntax reference lists the most frequently used Python file operations.",
            "Technical Definition: These expressions represent standard patterns around Python's built-in I/O and filesystem APIs.",
            "Beginner-Friendly Explanation: These are the patterns most programmers repeatedly use when working with files."
        ],
        lists: [
            {
                header: "Syntax Reference",
                definitions: [
                    "Open text for reading: `with open(\"file.txt\", \"r\", encoding=\"utf-8\") as file:`",
                    "Open text for writing: `with open(\"file.txt\", \"w\", encoding=\"utf-8\") as file:`",
                    "Open text for appending: `with open(\"file.txt\", \"a\", encoding=\"utf-8\") as file:`",
                    "Exclusive creation: `with open(\"file.txt\", \"x\", encoding=\"utf-8\") as file:`",
                    "Read all: `content = file.read()`",
                    "Read a limited amount: `content = file.read(100)`",
                    "Read one line: `line = file.readline()`",
                    "Read all remaining lines: `lines = file.readlines()`",
                    "Iterate lines: `for line in file:`",
                    "Write text: `file.write(\"Hello\")`",
                    "Write multiple strings: `file.writelines([\"A\\n\", \"B\\n\"])`",
                    "Current position: `position = file.tell()`",
                    "Beginning: `file.seek(0)`",
                    "End: `file.seek(0, 2)`",
                    "Truncate: `file.truncate()`",
                    "Path object: `path = Path(\"data.txt\")`",
                    "Path read: `text = path.read_text(encoding=\"utf-8\")`",
                    "Path write: `path.write_text(\"Hello\", encoding=\"utf-8\")`",
                    "Check file: `path.is_file()`",
                    "Check directory: `path.is_dir()`",
                    "Create directory: `path.mkdir(exist_ok=True)`"
                ]
            },
            {
                header: "Mode Reference",
                definitions: [
                    "`r` = read.",
                    "`w` = write and truncate.",
                    "`a` = append.",
                    "`x` = exclusive creation.",
                    "`+` = read and write/update.",
                    "`t` = text mode.",
                    "`b` = binary mode.",
                    "`r+` = read/write existing file.",
                    "`w+` = read/write with truncation.",
                    "`a+` = read/write with append semantics."
                ]
            },
            {
                header: "Common Exceptions",
                definitions: [
                    "FileNotFoundError = requested filesystem resource is absent.",
                    "FileExistsError = an exclusive-creation operation encountered an existing resource.",
                    "PermissionError = operating system denied access.",
                    "IsADirectoryError = a file operation targeted a directory where a file was expected.",
                    "NotADirectoryError = a directory operation encountered a non-directory component.",
                    "UnicodeDecodeError = bytes could not be decoded using the selected encoding.",
                    "UnicodeEncodeError = text could not be encoded using the selected encoding.",
                    "ValueError = an operation was attempted on an invalid or closed stream state in applicable cases.",
                    "OSError = broader operating-system-level error category."
                ]
            }
        ]
    },

    {
        title: "12. Common Overall File-Handling Errors and Debugging Checklist",
        definitions: [
            "Core Definition: File-handling debugging identifies whether a problem originates from the path, file state, mode, encoding, permissions, stream position, content format, or resource lifecycle.",
            "Technical Definition: Effective diagnostics classify failures according to Python exceptions, filesystem state, I/O semantics, and application-level assumptions.",
            "Beginner-Friendly Explanation: When file code fails, check the path, mode, encoding, permissions, and whether the file is still open."
        ],
        lists: [
            {
                title: "Debugging Checklist",
                definitions: [
                    "Core Definition: A file-debugging checklist is a systematic sequence for isolating file-operation failures.",
                    "Technical Definition: The checklist narrows possible causes by validating runtime path resolution, resource existence/type, access mode, encoding, stream lifecycle, position, and exception diagnostics.",
                    "Beginner-Friendly Explanation: Check the basics in a fixed order instead of guessing."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Diagnostic path inspection.",
                            code: `from pathlib import Path

path = Path("data.txt")

print("Current path:", path)
print("Absolute path:", path.resolve())
print("Exists:", path.exists())
print("Is file:", path.is_file())
print("Is directory:", path.is_dir())`,
                            explanations: [
                                "The relative path is displayed.",
                                "The resolved absolute path helps identify wrong-working-directory problems.",
                                "exists() reports whether the path currently exists.",
                                "is_file() and is_dir() distinguish resource type."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Systematic file diagnostic.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `from pathlib import Path

path = Path("data.txt")

print("Path:", path)
print("Resolved:", path.resolve())
print("Exists:", path.exists())
print("Is file:", path.is_file())

try:
    with path.open("r", encoding="utf-8") as file:
        print("First line:", file.readline().rstrip())

except FileNotFoundError:
    print("Diagnosis: file is missing.")

except PermissionError:
    print("Diagnosis: access is denied.")

except UnicodeDecodeError:
    print("Diagnosis: encoding is incorrect.")

except OSError as error:
    print("Diagnosis: other filesystem error:", error)`,
                                explanations: [
                                    "Path diagnostics establish what resource Python is actually targeting.",
                                    "The read operation is protected by targeted exceptions.",
                                    "rstrip() removes the line terminator from the displayed first line.",
                                    "Different failure classes receive different diagnostic messages."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Path: data.txt
Resolved: C:\\project\\data.txt
Exists: True
Is file: True
First line: Python File Handling`,
                            explanations: [
                                "The exact resolved path depends on the operating system and current working directory.",
                                "The final line displays the first line of the file without its trailing newline."
                            ]
                        },
                        explanations: [
                            "This is a practical model for diagnosing most beginner and intermediate file-I/O problems."
                        ]
                    }
                ],
                commonCases: [
                    "FileNotFoundError debugging.",
                    "Wrong-working-directory problems.",
                    "Encoding failures.",
                    "Permission failures.",
                    "Unexpectedly overwritten files.",
                    "Unexpected output formatting."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Wrong working directory.",
                        codeExamples: [
                            {
                                description: "Incorrect assumption",
                                code: `with open("data.txt", "r", encoding="utf-8") as file:
    print(file.read())`,
                                explanations: [
                                    "The program assumes data.txt is in the process's current working directory.",
                                    "The IDE or shell may use a different current directory than expected."
                                ]
                            },
                            {
                                description: "Correct diagnostic approach",
                                code: `from pathlib import Path

path = Path("data.txt")

print("Looking for:", path.resolve())

with path.open("r", encoding="utf-8") as file:
    print(file.read())`,
                                explanations: [
                                    "resolve() reveals the actual location Python is attempting to access.",
                                    "This makes wrong-directory errors easier to identify."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect Path.cwd() and Path.resolve() rather than assuming the script's directory and current working directory are identical."
                        ]
                    },
                    {
                        description: "Unexpected data loss from write mode.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `with open("important.txt", "w", encoding="utf-8") as file:
    file.write("New data")`,
                                explanations: [
                                    "Existing content is truncated immediately when the file is opened."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `with open("important.txt", "a", encoding="utf-8") as file:
    file.write("New data\\n")`,
                                explanations: [
                                    "Existing content is preserved.",
                                    "The new data is appended."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect the mode before diagnosing content corruption."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Python 3.14.7 Documentation - https://docs.python.org/3/",
                    "Python Tutorial: Input and Output - https://docs.python.org/3/tutorial/inputoutput.html",
                    "Python File and Directory Access - https://docs.python.org/3/library/filesys.html",
                    "Python I/O - https://docs.python.org/3/library/io.html",
                    "Python pathlib - https://docs.python.org/3/library/pathlib.html",
                    "Python Built-in open() - https://docs.python.org/3/library/functions.html#open",
                    "Python Built-in Exceptions - https://docs.python.org/3/library/exceptions.html",
                    "Python shutil - https://docs.python.org/3/library/shutil.html",
                    "Python tempfile - https://docs.python.org/3/library/tempfile.html",
                    "Python csv - https://docs.python.org/3/library/csv.html",
                    "Python json - https://docs.python.org/3/library/json.html"
                ]
            }
        ]
    }
]