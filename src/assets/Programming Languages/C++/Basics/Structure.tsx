import {type Components} from "../../../../components/Documentation"

export const CPPStructure: Components[] = [
    {
        title: 'What is Structure?', definitions: [
            'A C++ struct (structure) is a user-defined data type that groups related variables of different data types into a single unit.',
            'It acts as a lightweight blueprint for managing composite data.'
        ]
    }, {
        title: 'Basic Structure Definition & Initialization', 
        definitions: ['Declares the data types and variable names (members) enclosed in the structure.', 
            'Memory is only allocated when variables are instantiated.'],
        example: {
            codeExample: {
                code: `#include <iostream>\n#include <string>\n
struct Student {\n    std::string name;\n    int id;\n    float gpa;\n};\n
int main() {\n    // Initialization using uniform initialization\n    Student s1 = {"Alice", 101, 3.8f};
    std::cout << s1.name << " has a GPA of " << s1.gpa << "\n";\n    return 0;\n}`
            },
            outputExample: {outputCode: `Alice has a GPA of 3.8`},
            explanations: ['Student is a custom type.','s1 is created with specific values assigned in order.','Members are accessed using the dot operator (.).']
        }
    }, {
        title: 'Nested Structures', definitions: ['A structure defined inside another structure.','Useful for modeling hierarchical or complex real-world relationships.'],
        example: {
            codeExample: {code: `struct Address {\n    std::string city;\n    int zipCode;\n};\n
struct Employee {\n    std::string name;\n    double salary;\n    Address homeAddress; // Nested struct\n};\n
int main() {\n    Employee emp = {"Bob", 50000.0, {"Mabalacat", 2010}};\n    std::cout << emp.name << " lives in " << emp.homeAddress.city << "\\n";\n    return 0;\n}`},
            outputExample: {outputCode: `Bob lives in Mabalacat`},
            explanations: [
                'The Employee struct contains an instance of Address.',
                'Access nested members by chaining the dot operator (.) from the outer struct variable to the inner struct variable.'
            ]
        }
    }, {
        title: 'Array of Structures', definitions: ['An array where each index holds an instance of the defined structure.','Perfect for managing a list of items (e.g., records).'], 
        example: {
            codeExample: {code: `struct Point {\n    int x;\n    int y;\n};\n
int main() {\n    // Array of 3 Point structs\n    Point points[3] = {{1, 2}, {3, 4}, {5, 6}};\n
    for(int i = 0; i < 3; i++) {\n        std::cout << "Point " << i << ": (" << points[i].x << ", " << points[i].y << ")\\n";\n    }\n    return 0;\n}`},
            outputExample: {outputCode: `Point 0: (1, 2)\nPoint 1: (3, 4)\nPoint 2: (5, 6)`},
            explanation: [
                'points is an array containing three elements of type Point.',
                'The elements are accessed via their array index followed by the dot operator.'
            ]
        }
    }
]

/*

Explanation:  
*/