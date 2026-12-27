import { type Components } from "../../../../components/Documentation"

export const SQLDataTypes: Components[] = [
    {
        title: "What are the SQL data types?",
        definition: `SQL data types define the kind of data a column can hold such as numeric, string, date/time, and other specialized types. It is used to ensuring data integrity and optimizing storage and performance.`,
    }
]

export const SQLNumericalDataTypes: Components[] = [
    {
        title: "What is Numeric Data Types?",
        definition: `Stores whole numbers only. Commonly used for IDs, quantities, and counters.`,
        lists: [
            {
                title: `INT / INTEGER`,
                definitions: [
                    `Stores whole numbers only.`,
                    `Commonly used for IDs, quantities, and counters.`,
                    'Examples: -5, 100, 15000'
                ],
                example: {codeExample: {code: `age INT`}}
            }, {
                title: `TINYINT`,
                definitions: [
                    `Stores very small whole numbers typically -128 to 127. `,
                    `Often used for flags or small counts.`,
                    'Examples: 5, 10, 15'
                ],
                example: {codeExample: {code: `is_deleted`}}
            }, {
                title: `SMALLINT`,
                definitions: [
                    `Stores smaller integers range -32,768 to 32,767 and uses less storage than INT.`,
                    `Useful when the value range is limited.`,
                    'Examples: 1, 100, -10'
                ],
                example: {codeExample: {code: `score SMALLINT`}}
            }, {
                title: `BIG`,
                definitions: [
                    `Stores very large integers.`,
                    `Often used for large counters or population data.`,
                    'Examples: 1000000, 123456789'
                ],
                example: {codeExample: {code: `total_views BIGINT`}}
            }, {
                title: `DECIMAL(p, s) / NUMERIC(p, s)`,
                definitions: [
                    `Stores exact numeric values with fixed decimal places. `,
                    `Best for financial and precise calculations.`,
                    'Examples: 999.99'
                ],
                example: {codeExample: {code: `price DECIMAL(5, 2)`}}
            }, {
                title: `FLOAT`,
                definitions: [
                    `Stores approximate decimal numbers. `,
                    `Suitable for scientific or statistical data.`,
                    'Examples: 36.6, 98.45'
                ],
                example: {codeExample: {code: `temperature FLOAT `}}
            }, {
                title: `DOUBLE / DOUBLE PRECISION`,
                definitions: [
                    `Stores floating-point numbers with greater precision than FLOAT.`,
                    `Examples: 12345.6789, 0.000123`
                ],
                example: {codeExample: {code: `distance DOUBLE`}}
            }, {
                title: `REAL`,
                definition: `Stores floating-point numbers with single precision. Often similar to FLOAT.`,
                example: {codeExample: {code: `speed REAL`}}
            }, {
                title: `BIT`,
                definition: `Only stores 0 and 1`,
                example: {codeExample: {code: `is_active BIT`}}
            }
        ]
    }
]


export const SQLStringDataTypes: Components[] = [
    {
        title: "What is String Data Types?",
        definition: `String data types are used to store text such as names, words, codes, and long descriptions.`,
        lists: [
            {
                title: `CHAR(n)`,
                definitions: [
                    `Stores fixed-length text. If the stored value is shorter than n, spaces are added to fill the remaining length`,
                    `Examples: US, PH`
                ],
                example: {codeExample: {code: `country_code CHAR(2)`}}
            }, {
                title: `VARCHAR(n)`,
                definitions: [
                    `Stores variable-length text up to n characters. It only uses space needed for the actual text.`,
                    `Examples: john_doe, student123`
                ],
                example: {codeExample: {code: `username VARCHAR(50)`}}
            }, {
                title: `TEXT (MySQL, PostgreSQL)`,
                definitions: [
                    `Stores long text such as descriptions, articles, or comments. No fixed length is required.`,
                    'Example: "This product is made from recycled materials."'
                ],
                example: {codeExample: {code: `description TEXT`}}
            }, {
                title: `TINYTEXT (Database-specific)`,
                definition: `Stores very short text strings. Common in MySQL.`,
                example: {codeExample: {code: `short_note TINYTEXT`}}
            }, {
                title: `MEDIUMTEXT (Database-specific)`,
                definition: `Stores medium-length text, longer than TEXT in some databases.`,
                example: {codeExample: {code: `article_content MEDIUMTEXT`}}
            }, {
                title: `LONGTEXT (Database-specific)`,
                definition: `Stores extremely long text such as books or large documents.`,
                example: {codeExample: {code: `book_content LONGTEXT`}}
            }, {
                title: `NCHAR(n)`,
                definition: `Stores fixed-length Unicode text. Useful for multilingual data.`,
                example: {codeExample: {code: `language_code NCHAR(5)`}}
            }, {
                title: `NVARCHAR(n)`,
                definition: `Stores variable-length Unicode text. Commonly used for international characters.`,
                example: {codeExample: {code: `full_name NVARCHAR(100)`}}
            }, {
                title: `ENUM (String-based)`,
                definition: `Stores one value from a predefined list of text values.`,
                example: {codeExample: {code: `status ENUM('active', 'inactive', 'pending')`}}
            },
        ]
    }
]


export const SQLBinaryDataTypes: Components[] = [
    {
        title: "What is Binary Data Types?",
        definition: `Binary data types are used to store raw binary data such as images, files, encrypted values, and hashes.`,
        lists: [
            {
                title: `BINARY(n)`,
                definitions: [
                    `Stores fixed-length binary data. If the data is shorter than n bytes, it is padded.`,
                    `Common Use: MD5 hashes, fixed-size binary codes`,
                ],
                example: {codeExample: {code: `file_hash BINARY(16)`}}
            }, {
                title: `VARBINARY(n)`,
                definitions: [
                    `Stores variable-length binary data up to n bytes. Uses only the space needed.`,
                    `Common Use: Encrypted values, small binary files`,
                ],
                example: {codeExample: {code: `encrypted_key VARBINARY(255)`}}
            }, {
                title: `BLOB (Binary Large Object)`,
                definition: `Stores large binary data such as images, audio, and documents (PDFs) files.`,
                example: {codeExample: {code: `profile_image BLOB`}}
            }, {
                title: `TINYBLOB (Database-specific in MySQL) `,
                definition: `Stores very small binary data.`,
                example: {codeExample: {code: `icon TINYBLOB`}}
            }, {
                title: `MEDIUMBLOB (Database-specific)`,
                definition: `Stores medium-sized binary data.`,
                example: {codeExample: {code: `video_clip MEDIUMBLOB`}}
            }, {
                title: `LONGBLOB (Database-specific)`,
                definition: `Stores extremely large binary data.`,
                example: {codeExample: {code: `backup_file LONGBLOB`}}
            }, {
                title: `BYTEA (PostgreSQL)`,
                definition: `Binary storage`,
                example: {codeExample: {code: `file BYTEA`}}
            },
        ]
    }
]

export const SQLDateAndTimeDataTypes: Components[] = [
    {
        title: "What is Date and Time Data Types?",
        definition: `Used to store dates, times, and timestamps.`,
        lists: [
            {
                title: `DATE`,
                definitions: [
                    `Stores year, month, day`,
                    'Value: 1999-05-20'
                ],
                example: {codeExample: {code: `birth_date DATE `}}
            }, {
                title: `TIME`,
                definitions: [
                    `Stores time of day`,
                    'Value: 14:30:00'
                ],
                example: {codeExample: {code: `class_time TIME `}}
            }, {
                title: `DATETIME (MySQL)`,
                definitions: [
                    `Stores date and time`,
                    'Value: 2025-08-18 21:45:00'
                ],
                example: {codeExample: {code: `created_at DATETIME `}}
            }, {
                title: `TIMESTAMP`,
                definition: `It often stores values with respect to a time zone, which can be useful for globally deployed applications.`,
                example: {codeExample: {code: `login_at TIMESTAMP`}}
            }, {
                title: `YEAR (MySQL)`,
                definitions: [
                    `Stores year (2 or 4 digits)`,
                    'Value: 2025'
                ],
                example: {codeExample: {code: `graduation YEAR `}}
            }
        ]
    }
]


export const SQLBooleanDataTypes: Components[] = [
    {
        title: "What is Boolean Data Types?",
        definition: `It is represents logical truth values such as true and false.`,
        lists: [
            {
                title: `BOOLEAN / BOOL`,
                definition: `Stores true/false values`,
                example: {codeExample: {code: `is_active BOOLEAN `}}
            }
        ]
    }, 
]


export const SQLSpecializedDataTypes: Components[] = [
    {
        title: "What is Specialized Data Types?",
        definition: `Some are database-specific`,
        lists: [
            {
                title: `JSON (MySQL, PostgreSQL)`,
                definitions: [
                    `Stores JSON data`,
                    'Examples: {"name":"Alice","age":20}'
                ],
                example: {codeExample: {code: `info JSON`}}
            }, {
                title: `ARRAY (PostgreSQL)`,
                definitions: [
                    `Array of values`,
                    'Examples: {1,2,3}'
                ],
                example: {codeExample: {code: `list_numbers ARRAY`}}
            }, {
                title: `UUID (PostgreSQL)`,
                definitions: [
                    `Universally Unique Identifier`,
                    'Examples: 550e8400-e29b-41d4-a716-446655440000'
                ],
                example: {codeExample: {code: `id UUID`}}
            }, {
                title: `ENUM (MySQL)`,
                definition: `Predefined list of values`,
                example: {codeExample: {code: `status ENUM('Active','Inactive')`}}
            }, {
                title: `GEOMETRY (MySQL, PostGIS)`,
                definition: `Spatial/geographic data`,
                example: {codeExample: {code: ` coord POINT(40.7128, -74.0060)`}}
            }
        ]
    }
]