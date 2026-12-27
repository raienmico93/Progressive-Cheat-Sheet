import { type Components } from "../../../../components/Documentation"

export const NJSPath: Components[] = [
    {
        title: 'What is Path Module?',
        definition: 'The path module is a built-in Node.js module used to work with file and directory paths. It helps handle file paths in a way that works across different operating systems (Windows, macOS, Linux).'
    }, {
        title: 'Importing the path Module',
        definition: 'The path module is built into Node.js and does not require installation. Gives access to file system methods',
        example: {codeExample: {code: `const path = require('path');`}}
    }, {
        title: 'Path Properties',
        lists: [
            {
                title: 'path.sep',
                definition: 'Provides the platform-specific path segment separator.',
                example: {
                    codeExample: {code: `console.log(path.sep);

// Windows: '\\'
// POSIX (Linux/macOS): '/'`},
                    outputExample: {outputCode: '\\'},
                    explanation: 'Useful for splitting path strings manually while keeping your code cross-platform compatible.'
                }
            }, {
                title: 'path.delimiter',
                definition: 'Provides the platform-specific path delimiter used for environment variables.',
                example: {
                    codeExample: {code: `console.log(path.delimiter);
                        
// Windows: ';'
// POSIX (Linux/macOS): ':'`},
                    outputExample: {outputCode: ';'},
                    explanation: 'This is used to split paths in system variables like the PATH environment variable.'
                }
            }
        ]
    }, {
        title: 'Path Methods',
        lists: [
            {
                title: 'path.join - Joining Paths',
                definition: 'Joins multiple path segments into one normalized path. ',
                example: {
                    codeExample: {code: `console.log(path.join('folder', 'subfolder', 'file.txt'));`},
                    outputExample: {outputCode: `folder\\subfolder\\file.txt`},
                    explanation: `It simply concatenates the strings. If you provide .., it will resolve it by moving up one directory level.`
                }
            }, {
                title: 'path.resolve - Absolute Path',
                definition: 'Resolves an absolute path from a sequence of paths. Example',
                example: {
                    codeExample: {code: `console.log(path.resolve('folder', 'file.txt'));`},
                    outputExample: {outputCode: `C:\\Users\\user\\folder\\file.txt`},
                    explanation: `Unlike join, resolve always returns an absolute path. It processes arguments from right to left until an absolute path is formed; if none is found, it prepends the current working directory.`
                }
            }, {
                title: 'path.basename - Getting File Name',
                definition: 'Extracts the file name from a path. ',
                example: {
                    codeExample: {code: `console.log(path.basename('/users/admin/file.txt'));`},
                    outputExample: {outputCode: `file.txt`},
                    explanation: `Use the second argument to strip the file extension from the result.`
                }
            }, {
                title: 'path.dirname - Getting Directory Name',
                definition: 'Extracts the directory path. ',
                example: {
                    codeExample: {code: `console.log(path.dirname('/users/admin/file.txt'));`},
                    outputExample: {outputCode: `/users/admin`},
                    explanation: `It essentially returns everything except the last portion of the path.`
                }
            }, {
                title: 'path.extname - File Extension',
                definition: 'Returns the extension of the file. ',
                example: {
                    codeExample: {code: `console.log(path.extname('index.html'));`},
                    outputExample: {outputCode: `.html`},
                    explanation: `If there is no period in the last portion of the path, it returns an empty string.`
                }
            }, {
                title: 'path.parse - Parsing Paths',
                definition: 'Breaks a path into its components. Returns an object with root, dir, base, ext, and name. ',
                example: {
                    codeExample: {code: `console.log(path.parse('/users/admin/file.txt'));`},
                    outputExample: {outputCode: `{
  root: '/',
  dir: '/users/admin',
  base: 'file.txt',
  ext: '.txt',
  name: 'file'
}`},
                    explanation: `It breaks down a path string into a highly structured, easily accessible JavaScript object.`
                }
            }, {
                title: 'path.format – Formatting or Build Paths',
                definition: 'Creates a path string from an object. Inverse of path.parse(). ',
                example: {
                    codeExample: {code: `console.log(path.format({ dir: '/users/admin', base: 'file.txt'}));`},
                    outputExample: {outputCode: `/users/admin/file.txt`},
                    explanation: `It takes a structured path object and serializes it back into a standard path string.`
                }
            }, {
                title: 'path.isAbsolute - Checking Absolute Paths',
                definition: 'Checks if a path is absolute. Returns true or false. ',
                example: {
                    codeExample: {code: `console.log(path.isAbsolute('/users/admin'));`},
                    outputExample: {outputCode: `true`},
                    explanation: `On POSIX (Linux/macOS), an absolute path always starts with a forward slash /. On Windows, it starts with a drive letter (e.g., C:\\).`
                }
            }, {
                title: 'path.normalize - Clean Paths',
                definition: 'Resolves .., ., and duplicate separators. Cleans up messy paths.',
                example: {
                    codeExample: {code: `console.log(path.normalize('/users//admin/../file.txt'));`},
                    outputExample: {outputCode: `\\users\\file.txt`},
                    explanation: `It cleans up messy path strings by resolving the directory steps and removing accidental extra slashes.`
                }
            }, 
        ]
    }
]