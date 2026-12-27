import { type Components } from "../../../../components/Documentation";

export const PythonIntro: Components[] = [
    {
        title: 'What is Python?', definitions: [
            `Python is one of the world's most popular and widely used programming languages.`,
            `It was created by Guido van Rossum and first released in 1991.`,
            `Python is a high-level, interpreted programming language known for its simplicity, readability, and versatility.`,
            `It is designed to help developers write clear and efficient code with fewer lines than many other programming languages.`,
            <>Python is used in a wide range of fields, including:<ul>
                <li>Web development</li>
                <li>Software development</li>
                <li>Data analysis and visualization</li>
                <li>Artificial intelligence and machine learning</li>
                <li>Mathematics and scientific computing</li>
                <li>Automation and system scripting</li>
                <li>Cybersecurity and networking</li>
            </ul></>
        ]
    }, {
        title: 'What Can Python Do?', definition: 'Python is an incredibly versatile language that can be used for many different tasks:',
        definitions: [
            `Build dynamic web applications and APIs.`,
            `Automate repetitive tasks and workflows.`,
            `Connect to databases and manage data efficiently.`,
            `Read, write, and modify files.`,
            `Process and analyze large datasets.`,
            `Perform complex mathematical and scientific calculations.`,
            `Develop desktop and mobile applications.`,
            `Create machine learning and artificial intelligence solutions.`,
            `Rapidly prototype ideas and develop production-ready software.`
        ]
    }, {
        title: 'Why Choose Python?', definition: 'Python has become a favorite among beginners and professional developers for several reasons:',
        nestedDefinitions: [
            {name: 'Easy to Learn and Read', list: [
                {name: 'Python\'s syntax is simple and resembles the English language, making it easier to understand and write.'}]},
            {name: 'Cross-Platform Compatibility', list: [
                {name: 'Python works on multiple operating systems, including Windows, macOS, Linux, and Raspberry Pi.'}]},
            {name: 'Faster Development', list: [
                {name: 'Python allows developers to write programs with fewer lines of code, improving productivity and reducing development time.'}]},
            {name: 'Interpreted Language', list: [
                {name: 'Python code can be executed immediately without a separate compilation step, making testing and prototyping much faster.'}]},
            {name: 'Multiple Programming Paradigms', list: [
                {name: 'Python supports: Procedural programming, Object-oriented programming (OOP), and Functional programming.'},
                {name: 'This flexibility allows developers to choose the approach that best fits their projects.'}]},
        ]
    }, {
        title: 'Python Version', definitions: [
            `The current standard version is Python 3, which is actively maintained and continuously improved with new features, performance enhancements, and security updates. `,
            `Most modern Python applications and tutorials use Python 3.`
        ]
    }, {
        title: 'Writing Python Code', definitions: [
            `Python code can be written in any text editor, but developers often use Integrated Development Environments (IDEs) for better productivity and project management.`,
            <>Popular Python IDEs include:<ul><li>Thonny</li><li>PyCharm</li><li>NetBeans</li><li>Eclipse</li><li>Visual Studio Code</li></ul></>,
            `These tools provide features such as code completion, debugging, syntax highlighting, and project organization.`
        ]
    }, {
        title: 'Python Syntax Compared to Other Programming Languages', definition: 'Python was designed with readability as a primary goal. Some of its unique characteristics include:',
        lists: [
            {title: 'Simple and Clean Syntax', definition: 'Python uses straightforward syntax that is easy to understand, even for beginners.'}, 
            {title: 'No Semicolons Required', definition: 'Unlike many programming languages, Python uses new lines to end statements instead of semicolons.'}, 
            {
                title: 'Indentation Matters', definitions: [
                    'Python uses indentation (whitespace) to define code blocks, such as loops, functions, and classes. This encourages clean, consistent, and readable code.',
                    `Unlike languages such as C++, Java, or JavaScript that often use curly braces \`{}\` to define blocks, Python relies on indentation to structure code.`
                ],
                example: {codeExample: {code: `if age >= 18:\n    print("You are an adult.")\nelse:\n    print("You are a minor.")`},}
            }
        ]
    }
]

/*
## Conclusion

Python is a powerful, flexible, and beginner-friendly programming language that has become a standard tool in software development, data science, artificial intelligence, automation, and many other fields. 
Its simple syntax, extensive libraries, and strong community support make it an excellent choice for both new and experienced programmers.

*/