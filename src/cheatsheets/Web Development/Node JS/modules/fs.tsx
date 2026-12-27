import { type Components } from "../../../../components/Documentation"

export const NJSFileSystem: Components[] = [
    {
        title: 'What is File System?',
        definitions: [
            `The File System (fs) module is a core Node.js module used to work with files and directories. `,
            `It allows reading, writing, updating, deleting, and managing files on the server.`
        ],
    }, {
        title: 'Importing the fs Module',
        definition: 'The fs module is built into Node.js and does not require installation. Gives access to file system methods',
        example: {codeExample: {code: `const fs = require('fs');`}}
    }, {
        title: 'Reading Files',
        definition: 'Retrieves the contents of a specified file.',
        lists: [
            {
                title: 'Asynchronous File Read (Recommended)',
                definition: 'Reads a file without blocking the event loop. Non-blocking and Uses callbacks.',
                example: {
                    codeExample: {
                        code: `const fs = require('fs');\n
fs.readFile('example.txt', 'utf8', (err, data) => {\n    if (err) throw err;\n    console.log(data);\n});`
                    },
                    outputExample: {outputCode: `Hello World, This is Node js.`},
                    explanations: [
                        `The Node.js fs.readFile() Method takes the file path, encoding, and a callback function. `,
                        `The program continues running while the file is being read.`
                    ]
                }
            }, {
                title: 'Synchronous File Read (Not Recommended)',
                definition: 'Reads a file line-by-line but blocks execution. Not recommended for large or production apps.',
                example: {
                    codeExample: {
                        code: `const data = fs.readFileSync('data.txt', 'utf8');\nconsole.log(data);`
                    },
                    explanation: `The Node.js fs.readFileSync() Method returns the content directly but blocks further code execution until finished`
                }
            }
        ]
    }, {
        title: 'Writing Files',
        definition: 'Creates a new file or overwrites an existing one with specified data',
        lists: [
            {
                title: 'Write File (Overwrite)',
                definition: 'Creates or overwrites a file. Replaces existing content. ',
                example: {
                    codeExample: {
                        code: `fs.writeFile('example.txt', 'Hello Node', err => {\n    if (err) throw err;\n    console.log('File written');\n});`
                    },
                    outputExamples: [
                        {outputCode: `File written`},
                        {description: 'example.txt', outputCode: `Hello Node`}
                    ],
                    explanation: 'The Node.js fs.writeFile() Method replaces the entire content if the file exists.'
                }
            }, {
                title: 'Append to File',
                definition: 'Adds content to an existing file. Preserves previous content. ',
                example: {
                    codeExample: {
                        code: `fs.appendFile('example.txt', ', This is node.', err => {\n    if (err) throw err;\n    console.log('Appended');\n});`
                    },
                    outputExamples: [
                        {outputCode: `Appended`},
                        {description: 'example.txt', outputCode: `Hello Node, This is node.`}
                    ],
                    explanation: 'The Node.js fs.appendFile() Method adds data to the end of a file without deleting existing content.'
                }
            }
        ]
    }, {
        title: 'Deleting Files',
        definition: 'Removes files from the system. Permanently deletes the file.',
        example: {
            codeExample: {code: `fs.unlink('data.txt', err => {\n    if (err) throw err;\n    console.log('File deleted');\n});`},
            outputExample: {outputCode: `File deleted`},
            explanation: 'The Node.js fs.unlink() Method is specifically for files. To delete directories, you must use fs.rmdir() or fs.rm().'
        }
    }, {
        title: 'Renaming Files',
        definition: 'Changes file name or path. Can also move files between folders.',
        example: {
            codeExample: {code: `fs.rename('old.txt', 'new.txt', err => {\n    if (err) throw err;\n});`},
            explanation: 'If the second path is in a different directory, the Node.js fs.rename() Method effectively "moves" the file.'
        }
    }, {
        title: 'Working with Directories',
        lists: [
            {
                title: 'Create Directory (mkdir())',
                definition: 'Creates a new folder at the specified path. If the folder already exists, it throws an error (unless overridden with options).',
                example: {
                    codeExample: {code: `fs.mkdir('uploads', err => {\n    if (err) throw err;\n});`},
                    explanation: ''
                }
            }, {
                title: 'Read Directory (readdir())',
                definition: 'Reads the contents of a directory, returning an array of the names of the files and folders inside it.',
                example: {
                    codeExample: {code: `fs.readdir('./uploads', (err, files) => {\n    if (err) throw err;\n    console.log(files);\n});`},
                    explanation: ''
                }
            }, {
                title: 'Remove Directory (rmdir())',
                definition: 'Deletes a directory. Note that the directory must be completely empty of all files and sub-folders before it can be successfully deleted.',
                example: {
                    codeExample: {code: `fs.rmdir('uploads', err => {\n    if (err) throw err;\n});`},
                    explanation: ''
                }
            }, {
                title: 'Directory Status (stat())',
                definition: 'Retrieves information (metadata) about a specific path, such as whether the path points to a file or a directory.',
                example: {
                    codeExample: {code: `fs.stat('new.text', (err, stats) => {\n    if (err) throw err;\n    console.log(stats.size);\n});`},
                    explanation: ''
                }
            }
        ]
    }
]