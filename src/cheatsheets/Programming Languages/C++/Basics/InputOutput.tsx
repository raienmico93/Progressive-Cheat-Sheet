import { type Components } from "../../../../components/Documentation"

export const CPPIO: Components[] = [
    {
        title: 'What is Input/Output (I/O)?',
        definitions: [
            `Input/Output (I/O) handles data streams between your program and external entities like the console or files.`,
            `This is managed through the standard header <iostream> for consoles and <fstream> for files, using stream objects alongside insertion (<<) and extraction (>>) operators.`
        ]
    }, {
        title: 'std::cout (Standard Output)',
        definitions: [
            `A predefined object of the ostream class tied to the standard output device (usually the monitor).`,
            `It is used to display data to the screen or console.`,
            `It is part of the <iostream> library and typically represents your computer screen.`
        ],
        
        lists: [
            {
                title: 'Basic Example',
                definition: 'Uses the insertion operator (<<) to send strings or literal values to the console.',
                example: {
                    codeExample: {code: `#include <iostream>\nusing namespace std;\nint main() {\n    cout << "Hello, World!"; // Prints a simple string\n    return 0;\n}`},
                    outputExample: {outputCode: `Hello World`},
                    explanation: `The << operator "inserts" the text on its right into the cout stream on its left.`
                }
            }, {
                title: 'Outputting Variables',
                definition: 'cout automatically detects the data type of a variable (int, float, char, etc.) and prints it appropriately.',
                example: {
                    codeExample: {code: `#include <iostream>\nusing namespace std;\nint main() {\n    int age = 25;\n    cout << age; // Prints 25\n    return 0;\n}`},
                    outputExample: {outputCode: `25`},
                    explanations: [
                        `You do not need quotes around variable names.`,
                        `If you use quotes, it will print the literal text "age" instead of the value.`
                    ]
                }
            }, {
                title: 'Chaining Multiple Outputs',
                definition: 'You can use multiple << operators in a single statement to combine text and variables.',
                example: {
                    codeExample: {
                        code: `#include <iostream>\nusing namespace std;\n\nint main() {
    int age = 25;\n    cout << "I am " << age << " years old." << endl;\n    return 0;\n}`
                    }, outputExample: {outputCode: `I am 25 years old.`},
                    explanations: [
                        `cout outputs the string literal "I am ", followed by the value of the age variable, and then the string " years old.".`,
                        `endl flushes the output stream and inserts a new line.`
                    ]
                },
            }, {
                title: 'Newlines and Line Breaks',
                definition: 'cout does not add a line break by default. You must use \\n or std::endl.',
                example: {
                    codeExample: {
                        code: `cout << "Line 1" << endl;\ncout << "Line 2\\n";`
                    }, outputExample: {outputCode: `Line 1\nLine 2`},
                    explanations: [
                        `\\n is a simple character for a new line.`,
                        `endl adds a new line and also "flushes" the output buffer, ensuring data is written immediately to the screen.`
                    ]
                }
            }
        ]
    }, {
        title: 'std::cin (Standard Input)',
        definitions: [
            `A predefined object of the istream class tied to the standard input device (usually the keyboard).`,
            `It is used to read data typed by the user.`
        ], 
        lists: [
            {
                title: 'Basic Single Input',
                definitions: [
                    `Reads a single value from the user and stores it in a variable.`,
                    `It automatically skips leading whitespaces.`
                ],
                example: {
                    codeExample: {
                        code: `#include <iostream>\nusing namespace std;\n
int main() {
    int number;
    cout << "Enter a number: ";
    cin >> number;
    cout << "You entered: " << number << endl;
    return 0;
}`
                    }, outputExample: {outputCode: `Enter a number: 15\nYou entered: 15`},
                    explanations: [
                        `std::cin pauses the program and waits for the user to type a value and press Enter.`,
                        `The extraction operator (>>) assigns the typed value to the integer variable number.`
                    ]
                }
            }, {
                title: 'Chaining Inputs',
                definition: `Allows you to read multiple inputs sequentially using a single cin statement by chaining the >> operator.`,
                example: {
                    codeExample: {code: `#include <iostream>
using namespace std;

int main() {
    int x, y;
    cout << "Enter two numbers: ";
    cin >> x >> y;
    cout << "Sum: " << (x + y) << endl;

    return 0;
}`},
                    outputExample: {outputCode: `Enter two numbers: 1\n2\nSum: 3`},
                    explanation: `The program takes the first typed number and stores it in x, and the second typed number in y (separated by spaces or tabs).`
                }
            }, {
                title: 'Reading Strings (Single Word)',
                definition: `Reads text input up to the first space, tab, or newline character.`,
                example: {
                    codeExample: {code: `#include <iostream>
using namespace std;

int main() {
    string name;
    cout << "Enter your first name: ";
    cin >> name;
    cout << "Hello, " << name << "!" << endl;

    return 0;
}`},
                    outputExample: {outputCode: `Enter your first name: John Doe\nHello, John!`},
                    explanation: `If the user types John Doe, cin only reads John because it stops reading at the space`
                }
            }, {
                title: 'Reading Strings with Spaces (getline)',
                definition: `Reads an entire line of text, including spaces, until the user presses Enter.`,
                example: {
                    codeExample: {code: `#include <iostream>
using namespace std;

int main() {
    string fullName;
    cout << "Enter your full name: ";
    getline(cin, fullName);
    cout << "Hello, " << fullName << "!" << endl;

    return 0;
}`},
                    outputExample: {outputCode: `Enter your full name: John Doe\nHello, John Doe!`},
                    explanation: `getline() extracts characters from the input stream and stores them in fullName until it hits a newline character, allowing spaces in the input.`
                }
            }, {
                title: '',
                definitions: [
                    ``,
                    ``
                ],
                example: {
                    codeExample: {code: ``},
                    outputExample: {outputCode: ``},
                    explanations: [
                        ``,
                        ``
                    ]
                }
            }
        ]
    }
]