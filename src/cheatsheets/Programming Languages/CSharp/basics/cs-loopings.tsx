import { type Components } from "../../../../components/Documentation"

export const CSLoopings: Components[] = [
    {
        title: 'What is Java?'
    }
]

export const CSWhile: Components[] = [
    {
        title: 'What is while Loop?', definitions: [
            'The `while` loop repeatedly executes a target statement as long as a given condition remains `true`.',
            'It is a "pre-test" loop, meaning it checks the condition *before* entering the loop body.'
        ], example: {
            syntax: {codeSyntax: `while(expression)\n{\n    // Code Here\n}`},
            codeExample: {code: `int energy = 3;\n\nwhile (energy > 0)\n{\n    Console.WriteLine("Keep running...");\n    energy--; // Crucial step to avoid an infinite loop!\n}`},
            outputExample: {outputCode: ``},
            explanations: [
                'The program checks if `energy > 0`. Since 3 is greater than 0, it enters the loop.',
                'Inside the loop, it prints the message and decrements `energy` by 1.',
                'If you forget `energy--`, the condition stays `true` forever, crashing your program (or melting your CPU).'
            ]
        }
    }
]

export const CSDoWhile: Components[] = [
    {
        title: 'What is do while loop?', definitions: [
            'The `do-while` loop is a "post-test" loop. It executes the block of code first, and *then* evaluates the condition.',
            <>This guarantees that the code inside the loop runs <strong>at least once</strong>, regardless of whether the condition is true or false.</>
        ], example: {
            syntax: {codeSyntax: `do\n{\n    // Code Here\n} while (condition)`},
            codeExample: {code: `int attempts = 0;\n\ndo\n{\n    Console.WriteLine("Executing setup configuration...");\n    attempts++;\n} while (attempts < 0); // This condition is instantly false`},
            outputExample: {outputCode: `Executing setup configuration...`},
            explanations: [
                'The code inside the `do` block runs instantly. `attempts` becomes 1.',
                'Only *after* running does it check `while (attempts < 0)`.',
                'Since 1 is not less than 0, the loop terminates. Even though the condition was false from the start, the code still executed once.'
            ]
        }
    }
]

export const CSFor: Components[] = [
    {
        title: 'What is for loop?', definitions: ['The `for` loop is a control flow statement that allows you to execute a block of code a specific number of times.',
            'It packs initialization, condition testing, and increment/decrement into a single, clean line.'
        ], example: {
            syntax: {codeSyntax: `for(initialization; condition; iterator)\n{\n    // Code Here\n}`},
            codeExample: {code: `for (int i = 0; i < 3; i++)\n{\n    Console.WriteLine($"Iteration number: {i}");\n}`},
            outputExample: {outputCode: `0\n1\n2`},
            explanations: [
                <><strong>int i = 0 (Initialization)</strong>: Runs exactly once when the loop starts. It sets your starting point.</>,
                <><strong>i &lt; 3 (Condition)</strong>: Checked before *every* iteration. If `true`, the code inside executes. If `false`, the loop ends.</>,
                <><strong>i++ (Iterator)</strong>: Runs at the very end of each loop cycle, increasing `i` by 1.</>
            ]
        }
    }
]

export const CSForEach: Components[] = [
    {
        title: 'What is foreach Loop?', definitions: [
            'The foreach loop is specifically designed to iterate through collections (like Arrays, Lists, or Dictionaries).',
            'It abstracts away the index management entirely, making your code highly readable and preventing "off-by-one" errors.'
        ], example: {
            syntax: {codeSyntax: `foreach(datatype data in array)\n{\n   // Code Here\n}`},
            codeExample: {code: `string[] inventory = { "Sword", "Shield", "Potion" };\n\nforeach (string item in inventory)\n{\n    Console.WriteLine($"You have a {item} equipped.");\n}`},
            outputExample: {outputCode: `You have a Sword equipped.\nYou have a Shield equipped.\nYou have a Potion equipped.`},
            explanations: [
                '`string item` creates a temporary variable to hold the current element.',
                '`in inventory` tells C# which collection to loop through.',
                'C# automatically starts at index 0, extracts the value, executes the code, and moves to the next index until the collection is empty.',
                '⚠️ **Gotcha:** The iteration variable in a `foreach` loop is **read-only**. You cannot modify the underlying collection items directly inside a `foreach` loop (e.g., `item = "Axe"` will throw a compiler error).'
            ]
        }
    }
]

export const CSLoopControl: Components[] = [
    {
        title: 'What is break?', definition: 'Instantly terminates the loop entirely and jumps to the next line of code outside the loop.', example: {
            codeExample: {code: `for (int i = 1; i <= 10; i++)\n{\n    if (i == 4) break; // Eject!\n    Console.WriteLine(i); \n}`},
            outputExample: {outputCode: `1\n2\n3`}
        }
    }, {
        title: 'What is continue?', 
        definition: <>Skips the rest of the code in the <strong>current</strong> iteration and jumps straight to the next condition check/iteration.</>, 
        example: {
            codeExample: {code: `for (int i = 1; i <= 4; i++)\n{\n    if (i == 3) continue; // Skip 3\n    Console.WriteLine(i);\n}`},
            outputExample: {outputCode: `1\n2\n4`}
        }
    }
]
