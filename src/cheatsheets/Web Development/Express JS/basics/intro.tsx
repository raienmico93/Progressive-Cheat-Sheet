import { type Components } from "../../../../components/Documentation"

export const ExjsIntro: Components[] = [
    {
        title: 'What is ExpressJS?',
        definitions: [
            `ExpressJS is a fast, lightweight, and flexible web application framework for Node.js.`,
            `It provides a simple and powerful set of features for building websites, web applications, APIs, and backend services.`,
            `With ExpressJS, developers do not need to handle low-level tasks such as managing HTTP protocols or server processes manually.`,
            `Instead, Express simplifies server-side development by offering an easy-to-use API and a minimal structure.`,
            `Express was originally developed by TJ Holowaychuk and is currently maintained by the Node.js Foundation along with numerous open-source contributors.`
        ]
    }, {
        title: 'Why Use ExpressJS?',
        definitions: [
            `Unlike frameworks such as Django or Ruby on Rails, which follow strict architectural patterns and conventions, ExpressJS is **unopinionated**. This means developers have complete freedom to structure applications according to their own preferences.`,
            `ExpressJS is highly flexible and supports thousands of third-party modules available through npm, making it easy to extend functionality.`
        ]
    }, {
        title: 'Features of ExpressJS',
        lists: [
            {
                title: '1. Minimalistic Design',
                definitions: [
                    `ExpressJS follows a simple and lightweight design philosophy.`, 
                    `Developers can quickly create servers, define routes, and handle HTTP requests using only a few lines of code.`
                ]
            }, {
                title: '2. Middleware and Routing',
                definitions: [
                    `ExpressJS provides powerful routing features and supports all major HTTP methods such as GET, POST, PUT, and DELETE.`, 
                    `Middleware support allows developers to process requests efficiently and add custom functionalities.`
                ]
            }, {
                title: '3. Flexibility',
                definitions: [
                    `There are no strict rules or predefined project structures in ExpressJS. `, 
                    `Developers can organize code and build applications in any way they prefer.`
                ]
            }, {
                title: '4. Templating Support',
                definition: `ExpressJS supports multiple template engines such as Pug, EJS, and Handlebars, allowing dynamic HTML generation on the server side.`
            }, {
                title: '5. Static File Serving',
                definition: `ExpressJS can easily serve static files such as images, CSS, JavaScript files, and other assets from specified directories.`
            }, {
                title: '6. Built on Node.js',
                definition: `Since ExpressJS is built on Node.js, it fully supports asynchronous and event-driven programming, making applications highly scalable and efficient.`
            }, 
        ]
    }, {
        title: 'Applications of ExpressJS',
        lists: [
            {
                title: '1. RESTful APIs',
                definition: `ExpressJS is widely used for building RESTful APIs. It provides excellent support for handling routes, requests, and responses in API development.`
            }, {
                title: '2. Real-Time Applications',
                definition: `By leveraging the event-driven architecture of Node.js, ExpressJS can be used to create real-time applications such as chat applications, live notifications, and collaborative tools.`
            }, {
                title: '3. Single Page Applications (SPAs)',
                definition: `ExpressJS works seamlessly with modern frontend frameworks to build Single Page Applications (SPAs), enabling dynamic content updates and improved user experience.`
            }, 
        ]
    }, {
        title: 'ExpressJS vs Django vs Ruby on Rails',
        table: {
            equalWidth: true,
            th: ['Feature', 'ExpressJS', 'Django', 'Ruby on Rails'],
            td: [
                ['Language', 'JavaScript', 'Python', 'Ruby'],
                ['Flexibility', 'Highly flexible and unopinionated', 'Moderately flexible and opinionated', 'Highly opinionated'],
                ['Performance', 'High', 'Moderate', 'Moderate'],
                ['Middleware Support', 'Excellent', 'Limited', 'Limited'],
                ['Common Applications', 'REST APIs, Web Apps', 'Full-Stack Applications', 'Full-Stack Applications'],
            ]
        }
    }, {
        title: 'Pug Template Engine',
        definitions: [
            `Pug (formerly known as Jade) is a popular template engine commonly used with ExpressJS.`,
            `Pug helps developers create dynamic web pages quickly while keeping templates clean and readable.`
        ],
        lists: [
            {
                title: 'Features of Pug',
                definitions: [
                    `Generates clean and efficient HTML`,
                    `Supports dynamic content rendering`,
                    `Encourages reusable and maintainable code (DRY principle)`,
                    `Simplifies HTML writing with concise syntax`
                ]
            }
        ]
    }, 
]