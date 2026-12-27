import { type Components } from "../../../../components/Documentation"

export const CPPPointers: Components[] = [
    {
        title: 'What is Pointers?',
        definitions: [
            `A C++ pointer is a variable that stores the memory address of another variable. It allows efficient memory management and direct hardware access. `,
            `The two primary operators used are & (address-of operator) to get a location, and * (dereference operator) to access the value at that location.`
        ]
    }, {
        title: 'Pointer Declaration & Initialization',
        definition: 'Creates a pointer to hold the memory address of a variable of the same data type.',
        example: {
            codeExample: {
                code: `int age = 25;\nint* ptr = &age;\n\ncout << age << endl;\ncout << ptr << endl;`
            }, 
            outputExample: {outputCode: `25\n0x7ffcd7205794`},
            explanations: [
                `Declares an integer pointer and initializes it with the address of 'age'`,
                `int* defines a pointer to an integer. The &age gets the exact memory address where the value 25 is stored, and ptr stores that address.`
            ]
        }
    }, {
        title: 'Dereferencing a Pointer',
        definition: 'Accesses or modifies the actual data stored at the memory address a pointer is holding.',
        lists: [
            {
                title: 'Basic Dereferencing (Read Value)',
                definition: 'Uses the * operator on an existing pointer to "look inside" the address and read the value stored there.',
                example: {
                    codeExample: {
                        code: `int salary = 5000;\nint* ptr = &salary;\n\ncout << "Value pointed to: " << *ptr << "\\n"; `
                    },
                    outputExample: {outputCode: `Value pointed to: 5000`},
                    explanation: `While ptr alone outputs the memory address, *ptr dereferences the pointer to retrieve the actual integer 5000 stored at that address.`
                }
            },{
                title: 'Dereferencing (Modify Value)',
                definition: 'Uses the * operator on the left side of an assignment to directly change the value at the target memory address.',
                example: {
                    codeExample: {
                        code: `int x = 10;\nint* ptr = &x;\n
*ptr = 50; // Modifies the value at the address ptr points to
cout << "New value of x: " << x << "\\n"; // Outputs 50`
                    },
                    outputExample: {outputCode: `New value of x: 50`},
                    explanation: `Because ptr holds the address of x, executing *ptr = 50 alters the value of x directly in memory.`
                }
            },
        ]
    }, {
        title: 'Null Pointers (nullptr)',
        definition: 'A pointer that intentionally points to "nothing" or address 0. Used to initialize pointers safely.',
        example: {
            codeExample: {
                code: `int* pScore = nullptr;\nif (pScore == nullptr) {\n    cout << "Pointer is safe to use.";\n}`
            },
            outputExample: {outputCode: `Pointer is safe to use.`},
            explanations: [
                `Always initialize pointers to nullptr if they are not assigned to a valid variable yet.`,
                `This prevents them from pointing to unpredictable or unauthorized memory locations.`
            ]
        }
    }, {
        title: 'Pointer Arithmetic',
        definition: 'Performing addition or subtraction operations directly on a pointer\'s memory address.',
        example: {
            codeExample: {
                code: `int numbers[3] = {10, 20, 30};
int* ptr = numbers; // Pointers naturally point to the first element (numbers[0])

ptr++; // Increments the pointer to point to numbers[1]
std::cout << *ptr; // Outputs: 20`
            },
            outputExample: {outputCode: `20`},
            explanations: [
                `Incrementing an int* pointer doesn't just add 1 to the address`,
                `It shifts the address forward by the size of an integer (usually 4 bytes) to target the next item in memory.`
            ]
        }
    }, {
        title: 'Pointers and Arrays',
        definition: 'The name of a raw array in C++ fundamentally acts as a constant pointer to its first element.',
        example: {
            codeExample: {
                code: `int arr[2] = {5, 10};
int* ptr = arr; // Same as writing: int* ptr = &arr[0];

std::cout << *ptr;      // Outputs: 5
std::cout << *(ptr+1);  // Outputs: 10`
            },
            outputExample: {outputCode: `5\n10`},
            explanation: `We can easily traverse arrays by assigning the array variable to a pointer and offsetting it using simple addition.`
        }
    }, {
        title: 'Pass-by-Reference with Pointers',
        definition: 'Passing a memory address to a function, allowing the function to modify the original variable outside of its local scope.',
        example: {
            codeExample: {
                code: `void updateValue(int* p) {
    *p = 100; // Modifies the actual variable passed in
}

int main() {
    int myNum = 10;
    updateValue(&myNum);
    std::cout << myNum; // Outputs: 100
}`
            },
            outputExample: {outputCode: `100`},
            explanation: `By passing the memory address (&myNum) into a pointer parameter (int* p), any changes to *p directly update the original myNum variable without copying it.`
        }
    }, {
        title: 'Pointer to a Pointer',
        definition: 'A multi-level pointer that holds the memory address of another pointer.',
        example: {
            codeExample: {
                code: `int score = 50;
int* ptr = &score;
int** ptr2 = &ptr; // Pointer to a pointer

std::cout << **ptr2; // Outputs: 50`
            },
            outputExample: {outputCode: `50`},
            explanation: `ptr2 stores the memory address of ptr. To access the final value (score), you must dereference the pointer twice.`
        }
    }
]