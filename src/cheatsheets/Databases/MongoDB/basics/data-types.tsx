import { type Components } from "../../../../components/Documentation"

export const MDBDataTypes: Components[] = [
    {
        title: 'Overview', definitions: [
            'MongoDB stores data in BSON (Binary JSON) format, which supports a wide variety of data types far beyond standard JSON.',
            'These data types provide flexibility, speed, and precision when defining schema and running queries across your document collections.'
        ]
    }, {
        title: 'String & Text Data Types', lists: [
            {
                title: 'String', definition: 'Stores textual information using UTF-8 encoding. Any numeric values enclosed in quotes are treated as character strings.', example: {
                    codeExample: {code: `{\n    "name": "Alice Smith"\n}`},
                    explanation: 'Standard text data. Safe for special characters and widely used for names, addresses, and textual descriptions.'
                }
            }, {
                title: 'Symbol', definition: 'Typically reserved for languages that utilize a specific symbol data type. (Mostly replaced by String in modern MongoDB).', example: {
                    codeExample: {code: `{\n    "status": Symbol("open")\n}`},
                    explanation: 'Represents a symbol data value.'
                }
            }
        ]
    }, {
        title: 'Number & Numeric Data Types', lists: [
            {
                title: 'Integer (32-bit/64-bit)', definition: 'Whole numbers without any decimal fractions.', example: {
                    codeExample: {code: `{\n    "age": 28\n}`},
                    explanation: 'Used for whole counts (e.g., counters, inventory quantities, age).'
                }
            }, {
                title: 'Double', definition: 'Stores floating-point numbers (decimal numbers).', example: {
                    codeExample: {code: `{\n    "gpa": 3.8\n}`},
                    explanation: 'Handles fractional measurements like currency, ratings, or percentages.'
                }
            }, {
                title: 'Decimal128', definition: 'High-precision 128-bit floating-point number.', example: {
                    codeExample: {code: `{\n    "price": NumberDecimal("10.99")\n}`},
                    explanation: 'Preferred over Double for precise financial or mathematical calculations to avoid rounding errors.'
                }
            }
        ]
    }, {
        title: 'Boolean & Empty Data Types', lists: [
            {
                title: 'Boolean', definition: 'Stores one of two logical values: true or false.', example: {
                    codeExample: {code: `{\n    "isStudent": true\n}`},
                    explanation: 'Perfect for flags, on/off toggles, and simple binary states (e.g., active or inactive).'
                }
            }, {
                title: 'Null', definition: 'Represents the absence of a value.', example: {
                    codeExample: {code: `{\n    "graduationDate": null\n}`},
                    explanation: 'Serves as a placeholder for data that is either unknown, not applicable, or not yet defined.'
                }
            }
        ]
    }, {
        title: 'Date & Time Data Types', lists: [
            {
                title: 'Date', definition: 'Stores the date and time as the number of milliseconds since the Unix epoch.', example: {
                    codeExample: {code: `{\n    "createdAt": new Date("2026-06-28T02:19:00Z")\n}`},
                    explanation: 'Used for storing timestamps. Defaults to the current UTC time if instantiated with no arguments.'
                }
            }, {
                title: 'Timestamp', definition: 'A specialized internal data type specifically used for database replication and sharding processes.', example: {
                    codeExample: {code: `{\n    "lastModified": Timestamp(1782782782, 1)\n}`},
                    explanation: 'Not a general-purpose date type; it combines a timestamp and an incrementing counter for internal engine events.'
                }
            }
        ]
    }, {
        title: 'Collection & Structure Data Types', lists: [
            {
                title: 'Object (Embedded/Nested Document)', definition: 'Stores documents within documents.', example: {
                    codeExample: {code: `{\n    "address": { "city": "Manila", "zip": "3010" }\n}`},
                    explanation: 'Groups related data logically into key-value pairs to support complex, hierarchical data models.'
                }
            }, {
                title: 'Array', definition: 'An ordered collection of multiple values enclosed in square brackets.', example: {
                    codeExample: {code: `{\n    "skills": ["MongoDB", "Node.js", "Python"]\n}`},
                    explanation: 'Allows storing lists of items (or multiple data types) within a single field.'
                }
            }
        ]
    }, {
        title: 'Special & Binary Data Types', lists: [
            {
                title: 'ObjectId', definition: 'A unique, auto-generated 12-byte hexadecimal number that uniquely identifies documents in a collection.', example: {
                    codeExample: {code: `{\n    "_id": ObjectId("665eab1c9876543210abcdef")\n}`},
                    explanation: 'The default data type for the primary _id field. It contains embedded metadata like timestamp and machine ID.'
                }
            }, {
                title: 'Binary Data', definition: 'Stores arbitrary binary information.', example: {
                    codeExample: {code: `{\n    "profilePic": BinData(0, "MTIzNDU2")\n}`},
                    explanation: 'Used for saving files, encrypted data, or media content like images directly to the database.'
                }
            }, {
                title: 'Regular Expression', definition: 'Stores regex patterns in a field.', example: {
                    codeExample: {code: `{\n    "username": /^[a-z0-9_-]{3,16}$/\n}`},
                    explanation: 'Useful when you want to store a specific pattern-matching rule directly on a document field.'
                }
            }, {
                title: 'JavaScript', definition: 'Allows storing arbitrary JavaScript code functions directly within a document.', example: {
                    codeExample: {code: `{\n    "myFunction": function() { return "hello"; }\n}`},
                    explanation: 'Encompasses executable code strings. A variation called JavaScript with Scope allows pairing the code with an execution environment/scope.'
                }
            }
        ]
    }
]
