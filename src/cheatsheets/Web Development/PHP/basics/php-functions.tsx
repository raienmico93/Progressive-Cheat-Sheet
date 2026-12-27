import { type Components } from "../../../../components/Documentation"

export const PHPFunctions: Components[] = [
    {
                    title: "What is PHP Functions?",
                    definition: 'It is a group reusable code into named blocks that performs specific tasks.',
                    examples: [
                        {
                            description: 'Syntax',
                            codeExample: {
                                description: 'Syntax',
                                code: `function functionName() {\n    // code to execute\n}`,
                            }, explanations: [
                                `function - keyword to declare function`,
                                `functionName() - function name `,
                            ]
                        }, {
                            isTwoCols: true,
                            description: 'Example 1: Using a Single Call Function',
                            codeExample: {
                                code: `function sayHello() {\n    echo "Hello, World!";\n}\n\nsayHello(); // Call the function`
                            }, 
                            outputExample: {outputHTML: 'Hello, World!'},
                            explanations: [
                                `sayHello() is a function name.`,
                                `calling sayHello(); executes its code.`
                            ]
                        }, {
                            isTwoCols: true,
                            description: 'Example 2: Using a Multiple Call Functions',
                            codeExample: {
                                code: `function sayHello() {\n    echo "Hello, World!";\n}\n
sayHello(); // Call the 1st function
sayHello(); // Call the 2nd function
sayHello(); // Call the 3rd function`
                            }, 
                            outputExample: {outputHTML: <>Hello, World!<br/>Hello, World!<br/>Hello, World!</>},
                            explanations: [
                                `sayHello() is a function name.`,
                                `calling sayHello(); executes its code 3 times.`
                            ]
                        }
                    ]
                }, {
                    title: "Functions with Parameters",
                    definition: 'Parameters allow passing data into functions.',
                    examples: [
                        {
                            description: 'Syntax',
                            codeExample: {
                                description: 'Syntax',
                                code: `function functionName(param1, param2, ..., paramN) {\n    // code to execute\n}`,
                            }, explanations: [
                                `function - keyword to declare function`,
                                `functionName() - function name `,
                                `param - parameters`
                            ]
                        }, {
                            isTwoCols: true,
                            description: 'Example 1: Using a Single Parameter',
                            codeExample: {
                                code: `function greet($name) {
    echo "Hello, $name!";
}
greet("Lasagna"); // Hello, Lasagna!`
                            }, 
                            outputExample: {outputHTML: 'Hello, Lasagna!'},
                            explanations: [
                                `$name is a parameter.`,
                                `"Lasagna" is an argument passed when calling.`
                            ]
                        }, {
                            isTwoCols: true,
                            description: 'Example 2: Using a Multiple Parameters',
                            codeExample: {
                                code: `function add($a, $b) {
    echo $a + $b;
}\n
add(5, 7);   // 12`
                            }, 
                            outputExample: {outputHTML: 12},
                            explanations: [
                                `$a and $b are parameters.`,
                                `5 and 7 are arguments passed when calling.`
                            ]
                        }
                    ]
                }, {
                    title: "Default Parameter Values",
                    definition: 'You can set default values if no argument is provided. ',
                    example: {
                        isTwoCols: true,
                        codeExample: {
                            code: `function greet($name = "Guest") {
    echo "Welcome, $name!\\n";
}
greet();            // Welcome, Guest!
greet("Supreme");   // Welcome, Supreme!`
                        }, outputExample: {outputHTML: <>Welcome, Guest!<br/>Welcome, Supreme!</>},
                        explanation: `If no argument is passed, "Guest" is used.`
                    }
                }, {
                    title: "Return Statement",
                    definition: 'Functions can return values instead of printing.',
                    example: {
                        isTwoCols: true,
                        codeExample: {
                            code: `function square($n) {\n    return $n * $n;\n}\n\necho square(4); // 16`
                        }, outputExample: {outputHTML: 16},
                        explanations: [
                            `return sends the result back.`,
                            `Value can be stored in a variable.`
                        ]
                    }
                }, {
                    title: "Type Declarations (PHP 7+)",
                    definition: 'You can specify parameter and return types.',
                    example: {
                        isTwoCols: true,
                        codeExample: {
                            code: `function multiply(int $a, int $b): int {
    return $a * $b;
}

echo multiply(3, 4); // 12`
                        }, outputExample: {outputHTML: 12},
                        explanations: [
                            `Forces $a and $b to be integers.`,
                            `int enforces integer inputs`,
                            `: int enforces return type.`
                        ]
                    }
                }, {
                    title: "Variable-Length Arguments (...)",
                    definition: 'Use ... to accept unlimited arguments.',
                    example: {
                        isTwoCols: true,
                        codeExample: {
                            code: `function sumAll(...$numbers) {
    $sum = 0;
    foreach ($numbers as $num) {
        $sum += $num;
    }
    return $sum;
}

echo sumAll(1, 2, 3, 4); // 10`
                        }, outputExample: {outputHTML: 10},
                        explanations: [
                            `...$numbers packs arguments into an array.`,
                            `Function loops through them.`
                        ]
                    }
                }, {
                    title: "Anonymous Functions (Closures)",
                    definition: 'Functions without names, often stored in variables or passed as arguments.',
                    example: {
                        isTwoCols: true,
                        codeExample: {
                            code: `$square = function($n) {
    return $n * $n;
};
echo $square(6); // 36`
                        }, outputExample: {outputHTML: 36},
                        explanations: [
                            `Function is stored in $square.`,
                            `Called just like normal functions.`
                        ]
                    }
                }, {
                    title: "Passing by Reference (&)",
                    definition: 'Lets a function modify the original variable.',
                    example: {
                        isTwoCols: true,
                        codeExample: {
                            code: `function addOne(&$number) {
    $number++;
}
$x = 5;
addOne($x);
echo $x; // 6`
                        }, outputExample: {outputHTML: 6},
                        explanations: [
                            `&$number makes $number a reference.`,
                            `Changing $number also changes $x.`
                        ]
                    }
                }, {
                    title: "Arrow Functions (PHP 7.4+)",
                    definition: 'Short syntax for simple anonymous functions.',
                    example: {
                        isTwoCols: true,
                        codeExample: {
                            code: `<?php
$square = fn($n) => $n * $n;
echo $square(7); // 49
?>`
                        }, outputExample: {outputHTML: 49},
                        explanations: [
                            `fn($n) => ... is shorthand for function($n) { return ...; }.`,
                            `Great for short one-liners.`
                        ]
                    }
                }, {
                    title: "Recursive Functions",
                    definition: 'The function calls itself.',
                    example: {
                        isTwoCols: true,
                        codeExample: {
                            code: `function factorial($n) {
    if ($n <= 1) return 1;
    return $n * factorial($n - 1);
}

echo factorial(5);`
                        }, outputExample: {outputHTML: 120},
                    }
                }
]