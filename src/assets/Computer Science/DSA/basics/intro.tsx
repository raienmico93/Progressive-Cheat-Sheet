import type { Components } from "../../../../components/Documentation";

export const Intro: Components[] = [
    {
        title: 'Overview', definitions: [
            <><strong>Data Structures and Algorithms (DSA)</strong> are fundamental concepts in computer science that enable programmers to write efficient, organized, and optimized software.</>,
            <>A <strong>data structure</strong> determines how data is stored and organized, while an <strong>algorithm</strong> defines the sequence of steps used to process that data and solve a problem efficiently.</>,
            'Choosing the appropriate data structure and algorithm can significantly improve a program\'s speed, memory usage, and scalability.'
        ]
    }, {
        title: 'What is a Data Structure?', definitions: [
            'A data structure is a systematic method of organizing, storing, and managing data so that it can be accessed, modified, and processed efficiently.',
            'It provides an organized way of handling large amounts of data while optimizing performance.'
        ], lists: [
            {
                title: 'Data Structure Components', 
                definition: 'Every data structure consists of two essential components:', 
                definitions: [
                    <><strong>1. Interface</strong> - it defines the operations that can be performed on a data structure. 
                    The interface describes what the data structure can do without explaining how it works internally. It specifies:<ul>
                        <li>The available operations</li><li>The parameters accepted by each operation</li><li>The return values</li>
                    </ul></>,
                    <><strong>2. Implementation</strong> - it provides the internal representation of the data structure. 
                    Implementation focuses on **how** the data structure functions behind the scenes. It defines:<ul>
                        <li>How data is stored</li><li>How each operation is performed</li><li>The algorithms used to manipulate the data</li>
                    </ul></>,
                ]
            }, {
                title: 'Types of Data Structures', nestedDefinitions: [
                    {name: 'Some of the most commonly used data structures include:', list: [
                        {name: 'Array'},{name: 'String'},{name: 'Linked List', list: [{name: 'Doubly Linked List'},{name: 'Circular Linked List'}]},
                        {name: 'Stack'},{name: 'Queue'},{name: 'Heap'},{name: 'Hash Table'},{name: 'Matrix (Grid)'},{name: 'Graph'},{name: 'Tree'},
                    ]},
                    {name: 'Each data structure has unique characteristics, strengths, and applications depending on the problem being solved.'}
                ]
            }
        ]
    }, {
        title: 'What is an Algorithm?', definition: [
            'An algorithm is a well-defined sequence of instructions designed to solve a specific problem or accomplish a particular task.',
            'Algorithms are independent of programming languages, meaning the same algorithm can be implemented in languages such as Python, Java, C++, or JavaScript.',
            <>A good algorithm should be:<ul><li>Correct</li><li>Efficient</li><li>Easy to understand</li><li>Scalable</li><li>Finite (must eventually terminate)</li></ul></>
        ], lists: [
            {
                title: 'Algorithms can be classified into several categories, including:', nestedDefinitions: [
                    {name: 'Types of Algorithms', list: [
                        {name: 'Searching Algorithms'},{name: 'Sorting Algorithms'},{name: 'Approximation Algorithms'},{name: 'Divide and Conquer Algorithms'},
                        {name: 'Greedy Algorithms'},{name: 'Recursive Algorithms'},{name: 'Backtracking Algorithms'},{name: 'Randomized Algorithms'},
                        {name: 'Dynamic Programming Algorithms'},{name: 'Pattern Searching Algorithms'},{name: 'Mathematical Algorithms'},{name: 'Geometric Algorithms'},
                        {name: 'Bitwise Algorithms'},{name: 'Branch and Bound Algorithms'},
                    ]}, {name: 'Each category is designed to solve different classes of computational problems.'},
                ]
            }
        ]
    }, {
        title: 'Characteristics of a Good Data Structure', definitions: [
            <>An effective data structure should possess the following characteristics:<ol>
                <li><strong>Correctness</strong> - The implementation must correctly perform all operations defined in its interface.</li>
                <li><strong>Time Complexity</strong> - Operations should execute as quickly as possible, minimizing execution time.</li>
                <li><strong>Space Complexity</strong> - The data structure should use memory efficiently while maintaining good performance.</li>
            </ol></>
        ]
    }, {
        title: 'Execution Time Cases', definitions: [
            <>When analyzing algorithms and data structures, three common execution scenarios are considered.<ul>
                <li><strong>Worst Case</strong> <ul>
                    <li>It represents the maximum amount of time an operation may require.</li>
                    <li>If the worst-case running time is <strong>f(n)</strong>, the operation will never take longer than <strong>f(n)</strong> for an input size <strong>n</strong>.</li>
                </ul></li>
                <li><strong>Average Case</strong> <ul>
                    <li>It estimates the expected running time over all possible inputs.</li>
                    <li>If one operation requires <strong>f(n)</strong> time on average, then <strong>m</strong> operations require approximately <strong>m × f(n)</strong> time.</li>
                </ul></li>
                <li><strong>Best Case</strong> <ul>
                    <li>It represents the minimum possible execution time for an operation under the most favorable conditions.</li>
                </ul></li>
            </ul></>
        ]
    }, {
        title: 'Basic DSA Terminologies', table: {
            equalWidth: true, rowHeaders: true,
            th: ['Terminology', 'Definition'], 
            td:[
                ['Data', 'Raw facts, values, or information that can be processed by a computer.'],
                ['Data Item', 'A single unit of data.'],
                ['Group Item', 'A data item that can be divided into smaller sub-items.'],
                ['Elementary Item', 'A data item that cannot be divided further.'],
                ['Entity', 'A real-world object or concept that contains specific attributes or properties.'],
                ['Attribute', 'A property or characteristic that describes an entity.'],
                ['Entity Set', 'A collection of entities that share similar attributes.'],
                ['Field', 'The smallest unit of information representing a single attribute of an entity.'],
                ['Record', 'A collection of related fields describing one entity.'],
                ['File', 'A collection of related records stored together.'],
            ]
        }
    }, {
        title: 'Why Learn Data Structures and Algorithms?', definitions: [
            <>Studying Data Structures and Algorithms helps programmers:<ul>
                <li>Solve complex problems efficiently.</li><li>Write faster and more optimized programs.</li><li>Improve memory utilization.</li>
                <li>Build scalable software applications.</li><li>Perform better in coding interviews and programming competitions.</li><li>Develop strong logical and analytical thinking skills.</li>
            </ul></>,
            'DSA is widely used in software development, artificial intelligence, databases, networking, cybersecurity, operating systems, game development, and many other fields of computer science.'
        ]
    }
]

/*
# Summary
Data Structures and Algorithms form the foundation of efficient programming. 
Data structures determine how information is organized and stored, while algorithms define how that information is processed to solve problems. 
Understanding these concepts enables developers to create software that is faster, more reliable, and capable of handling large amounts of data efficiently. 
Mastering DSA is an essential step toward becoming a skilled software engineer or computer scientist.

*/