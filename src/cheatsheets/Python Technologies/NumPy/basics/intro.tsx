import { type Components } from "../../../../components/Documentation"

export const NumpyIntro: Components[] = [
    {
        title: 'What is NumPy?', definitions: [
            `NumPy (Numerical Python) is the foundational library for scientific computing in Python. `,
            `It provides powerful tools for working with large, multi-dimensional datasets and performing high-performance numerical computations.`,
            `At its core, NumPy offers the ndarray (N-dimensional array) object, along with a rich collection of functions for mathematical operations, linear algebra, statistics, random number generation, Fourier transforms, data manipulation, and much more.`,
            `NumPy serves as the backbone of the Python scientific ecosystem, powering libraries used in fields such as data science, machine learning, engineering, finance, physics, and artificial intelligence.`,
            `Many Python-based scientific packages are built on top of NumPy arrays and rely on them for efficient data processing. `
        ]
    }, {
        title: 'The NumPy `ndarray`', definitions: [
            'The heart of NumPy is the `ndarray`, a fast and memory-efficient data structure designed to store and manipulate large collections of numerical data.',
            'Unlike Python lists, NumPy arrays are optimized for numerical computation and are implemented using highly optimized compiled code. '
        ], lists: [
            {
                title: 'Key Characteristics of NumPy Arrays',
                nestedDefinitions: [
                    {name: <strong>1. Fixed Size</strong>, list: [
                        {name: 'Once created, a NumPy array has a fixed size.'},
                        {name: 'Unlike Python lists, which can dynamically grow or shrink, changing the size of an array requires creating a new array and discarding the original one.'}
                    ]}, {name: <strong>2. Homogeneous Data Type</strong>, list: [
                        {name: 'All elements in a NumPy array must share the same data type.'},
                        {name: 'This uniformity allows NumPy to store data more efficiently in memory and perform operations much faster than standard Python sequences.'}
                    ]}, {name: <strong>3. Efficient Numerical Operations</strong>, list: [
                        {name: 'NumPy enables high-performance mathematical and logical operations on entire datasets without the need for explicit loops.'},
                        {name: 'These operations are executed using optimized compiled code, making them significantly faster than equivalent Python implementations.'}
                    ]}, 
                ]
            }
        ]
    }, {
        title: 'Why Use NumPy?', definitions: [
            `Scientific and data-intensive applications often involve processing millions of values.`,
            `Using Python lists for such tasks can become slow because each operation must be interpreted by Python at runtime.`
        ], examples: [
            {
                description: 'Consider two lists, `a` and `b`, containing numerical values. To multiply corresponding elements using pure Python',
                codeExample: {code: `c = []\nfor i in range(len(a)):\n    c.append(a[i] * b[i])`},
                explanation: 'While this works correctly, it becomes inefficient for large datasets because Python must repeatedly execute loop instructions and manage Python objects.'
            }, {
                description: 'In a lower-level language such as C, the same operation would look like',
                codeExample: {description: 'C', code: `for (i = 0; i < rows; i++) {\n    c[i] = a[i] * b[i];\n}`},
                explanation: 'This approach is much faster because it eliminates the overhead associated with Python\'s interpreter.'
            }, {
                description: 'NumPy combines the simplicity of Python with the speed of compiled code. The equivalent operation becomes',
                codeExample: {code: `c = a * b`},
                explanation: 'This single line performs element-wise multiplication at near-C speed while remaining easy to read and maintain.'
            }, 
        ]
    }, {
        title: 'Why Is NumPy Fast?', definition: 'NumPy\'s performance advantage comes primarily from two fundamental concepts:', lists: [
            {
                title: '1. Vectorization', definitions: [
                    `Vectorization refers to performing operations on entire arrays rather than processing elements one at a time through explicit loops. `,
                    `The looping occurs internally within highly optimized C code, which is significantly faster than Python loops.`
                ], 
                nestedDefinitions: [{
                    name: <strong>Benefits of Vectorization</strong>, list: [
                        {name: 'More concise and readable code'},
                        {name: 'Fewer lines of code, reducing the likelihood of bugs'},
                        {name: 'Mathematical expressions closely resemble standard mathematical notation'},
                        {name: 'Better performance due to optimized low-level implementations'},
                        {name: 'More "Pythonic" programming style'},
                    ]
                }],
                example: {codeExample: {code: `result = a * b`}, explanation: 'is both simpler and substantially faster than manually iterating through arrays.'}
            }, {
                title: '2. Broadcasting', definitions: [
                    `Broadcasting is NumPy's mechanism for performing element-wise operations on arrays of different shapes when their dimensions are compatible. `,
                    `It automatically expands smaller arrays to match larger ones without physically copying data, making computations both efficient and intuitive. `,
                    `Broadcasting enables powerful operations involving vectors, matrices, and higher-dimensional arrays while avoiding unnecessary memory usage.`
                ], example: {
                    codeExample: {code: `import numpy as np\n\na = np.array([1, 2, 3])\nb = 10\n\nresult = a + b`},
                    outputExample: {outputCode: `[11 12 13]`},
                    explanations: ['Here, the scalar value `10` is automatically "broadcast" across every element of the array.']
                },
            }
        ]
    }, {
        title: 'NumPy as the Foundation of Scientific Python',
        definitions: [
            `NumPy has become the standard language for multidimensional data in Python. `,
            `Most scientific, engineering, and machine learning libraries use NumPy arrays internally because they provide a common and efficient representation of numerical data.`
        ],
        nestedDefinitions: [
            {name: 'Popular libraries built upon or tightly integrated with NumPy include:', list: [
                {name: 'Pandas'},
                {name: 'SciPy'},
                {name: 'Matplotlib'},
                {name: 'Scikit-learn'},
                {name: 'TensorFlow'},
                {name: 'PyTorch'},
            ]},
            {name: 'As a result, understanding NumPy is an essential skill for anyone working in data science, machine learning, scientific computing, engineering, or quantitative research.'}
        ]
    }
]

/*
# Conclusion

NumPy is much more than an array library—it is the foundation of numerical computing in Python. Its powerful **ndarray** structure, combined with **vectorization** and **broadcasting**, enables developers and researchers to write concise, readable, and highly efficient code. By bridging Python's ease of use with the performance of compiled languages, NumPy has become the de facto standard for numerical and scientific computing in the Python ecosystem. ([NumPy][1])

*/