import { type Components } from "../../../../components/Documentation"

export const JavaIntroduction: Components[] = [
    {
        title: 'What is Java?',
        definitions: [
            `Java is one of the world's most popular and widely used programming languages.`,
            `It was originally developed by James Gosling and his team at Sun Microsystems and was officially released in 1995 as part of the Java platform.`,
            `Java was designed with the philosophy of "Write Once, Run Anywhere" (WORA), allowing developers to write code that can run on any platform equipped with a Java Virtual Machine (JVM).`,
            `This portability, combined with its reliability and security, has made Java a preferred choice for enterprise applications, web services, mobile applications, and cloud-based systems.`,
            `Java has evolved significantly since its first release.`,
            `As of today, Java continues to receive regular updates through the Java Standard Edition (Java SE) platform, introducing new language features, performance improvements, and enhanced security capabilities.`
        ]
    }, {
        title: 'Java Platform Editions',
        definition: 'To support different application domains, Java is available in several editions:',
        definitions: [
            <><strong>Java SE (Standard Edition)</strong> – Provides the core language and libraries for desktop and general-purpose applications.</>,
            <><strong>Java EE / Jakarta EE</strong> – Designed for enterprise-level applications, including web services and distributed systems.</>,
            <><strong>Java ME (Micro Edition)</strong> – Created for embedded devices and mobile platforms.</>
        ]
    }, {
        title: 'Key Features of Java',
        definitions: [
            <><strong>Object-Oriented</strong><ul>
                <li>Java follows the Object-Oriented Programming (OOP) paradigm, where everything revolves around objects and classes.</li>
                <li>This approach promotes code reusability, modularity, and maintainability.</li>
            </ul></>,
            <><strong>Platform Independent</strong><ul>
                <li>Unlike many programming languages that compile directly into machine-specific code, Java source code is compiled into bytecode, which can run on any JVM regardless of the underlying operating system.</li>
            </ul></>,
            <><strong>Simple and Easy to Learn</strong><ul>
                <li>Java was designed with simplicity in mind.</li>
                <li>Its syntax is influenced by C and C++, making it familiar to many programmers while removing complex features such as pointers and multiple inheritance.</li>
            </ul></>,
            <><strong>Secure</strong><ul>
                <li>Java provides a secure programming environment through features such as:<ul>
                    <li>Bytecode verification</li>
                    <li>Access control mechanisms</li>
                    <li>Exception handling</li>
                    <li>Public-key encryption support</li>
                </ul>These features help developers build secure and tamper-resistant applications.</li>
            </ul></>,
            <><strong>Architecture Neutral</strong><ul>
                <li>Java compilers generate an architecture-independent bytecode format, enabling applications to run across diverse hardware platforms without modification.</li>
            </ul></>,
            <><strong>Portable</strong><ul>
                <li>Java minimizes implementation-dependent behavior, ensuring that programs behave consistently across different environments.</li>
            </ul></>,
            <><strong>Robust</strong><ul>
                <li>Java emphasizes reliability through:<ul>
                    <li>Strong memory management</li>
                    <li>Automatic garbage collection</li>
                    <li>Compile-time error checking</li>
                    <li>Runtime exception handling</li>
                </ul></li>
            </ul></>,
            <><strong>Multithreaded</strong><ul>
                <li>Java supports multithreading, enabling applications to perform multiple tasks simultaneously and efficiently.</li>
            </ul></>, 
            <><strong>Interpreted and Compiled</strong><ul>
                <li>Java source code is compiled into bytecode and then interpreted or JIT-compiled by the JVM, combining portability with performance.</li>
            </ul></>,
            <><strong>High Performance</strong><ul>
                <li>Modern JVMs use Just-In-Time (JIT) compilation and runtime optimizations to achieve high execution speed.</li>
            </ul></>,
            <><strong>Distributed</strong><ul>
                <li>Java includes extensive networking libraries, making it ideal for developing distributed and internet-based applications.</li>
            </ul></>,
            <><strong>Dynamic</strong><ul>
                <li>Java can dynamically load classes and adapt to changing runtime environments, making applications more flexible and extensible.</li>
            </ul></>
        ],
    }, {
        title: 'Hello World Program in Java', definition: 'The traditional starting point for learning any programming language is the "Hello World" program.',
        example: {
            codeExample: {
                code: `public class MyFirstJavaProgram {

    /*
     * This is my first Java program.
     * It prints "Hello World" to the console.
     */

    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}`
            }, outputExample: {outputCode: `Hello World`},
            explanations: [
                `public class MyFirstJavaProgram defines a class named MyFirstJavaProgram.`,
                `main() is the entry point of every Java application.`,
                `System.out.println() displays text on the console.`,
                `The statement ends with a semicolon (;).`
            ]
        }
    }, {
        title: 'History of Java',
        definitions: [
            `The Java project began in June 1991 when James Gosling started developing a language for interactive television and consumer electronics devices.`,
            `Initially, the language was named Oak, after an oak tree outside Gosling's office. Later, it was renamed Java, a name selected from a list of possible alternatives.`,
            <>Major milestones in Java's history include: <ul>
            <li><strong>1991</strong> - Java project initiated as Oak</li>
            <li><strong>1995</strong> - Java 1.0 released publicly</li>
            <li><strong>2006</strong> - Sun Microsystems released much of Java as open-source software</li>
            <li><strong>2007</strong> - Nearly all core Java code became open source</li>
            <li><strong>Present</strong> - Java continues to evolve with regular feature releases and long-term support (LTS) versions</li></ul></>,
            `Java's commitment to portability, security, and performance has enabled it to remain one of the most influential programming languages in the software industry.`
        ],
    }, {
        title: 'Tools Required for Java Development',
        definition: 'To start programming in Java, you will need:',
        lists: [
            {
                title: 'Hardware Requirements',
                definitions: [`A modern computer (Windows, Linux, or macOS)`, `At least 4 GB RAM (8 GB or more recommended)`]
            }, {
                title: 'Software Requirements',
                definitions: [
                    `Java Development Kit (JDK) version 8 or later`,
                    <>A text editor or Integrated Development Environment (IDE), such as:<ul>
                        <li>IntelliJ IDEA</li>
                        <li>Eclipse</li>
                        <li>NetBeans</li>
                        <li>Visual Studio Code</li>
                    </ul></>,
                ]
            }, {
                title: 'Supported Operating Systems',
                definitions: [`Windows`, `Linux`, `macOS`]
            }
        ]
    }, {
        title: 'Applications of Java',
        definition: 'Java is widely used in many areas of software development, including:',
        definitions: [
            `Desktop applications`,
            `Web applications`,
            `Enterprise systems`,
            `Mobile applications (Android)`,
            `Cloud-native applications`,
            `Microservices`,
            `Big Data technologies`,
            `Internet of Things (IoT)`,
            `Distributed systems`
        ]
    }
]
