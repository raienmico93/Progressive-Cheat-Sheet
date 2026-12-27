import type { Components } from "../../../../components/Documentation";

export const Intro: Components[] = [
    {
        title: 'What is Flask?', definitions: [
            'Flask is a lightweight, open-source web application framework written in Python.',
            'It was created by Armin Ronacher and is maintained by a community of developers.',
            'Flask is designed to make web development simple, flexible, and scalable while giving developers complete control over application design.',
            <>Flask is built on two powerful Python libraries:<ul>
                <li><strong>Werkzeug</strong> – A WSGI (Web Server Gateway Interface) toolkit that provides routing, request handling, response objects, and debugging features.</li>
                <li><strong>Jinja2</strong> – A modern templating engine that helps developers create dynamic web pages by combining HTML templates with Python data.</li>
            </ul></>,
            'Because of its simplicity and extensibility, Flask is widely used for developing web applications, RESTful APIs, microservices, and backend systems.'
        ]
    }, {
        title: 'WSGI (Web Server Gateway Interface)', definitions: [
            'WSGI is a standard specification that defines how Python web applications communicate with web servers.',
            'It acts as a bridge between the web server and the Python application, ensuring compatibility across different servers and frameworks.'
        ], lists: [{
            title: 'Benefits of WSGI:', definitions: [
                'Standardized communication protocol', 'Improved portability across web servers', 
                'Better scalability and performance', 'Simplifies deployment of Python web applications'
            ]
        }]
    }, {
        title: 'Werkzeug', definitions: [
            'Werkzeug is a comprehensive WSGI utility library that provides the foundation for Flask.',
            'It handles low-level web application tasks, allowing developers to focus on building application features rather than infrastructure.',
            'Flask uses Werkzeug as its underlying web framework engine.'
        ], lists: [{
            title: 'Key Features of Werkzeug', definitions: [
                'URL routing', 'Request and response objects', 'Session management',
                'Debugging tools', 'HTTP utilities', 'Secure cookie handling'
            ]
        }]
    }, {
        title: 'Jinja2 Template Engine', definitions: [
            'Jinja2 is a powerful and flexible templating engine for Python.', 
            'It enables developers to generate dynamic HTML pages by embedding Python-like expressions within templates.'
        ], lists: [{
            title: 'Features of Jinja2', definitions: [
                'Template inheritance', 'Reusable components', 'Conditional statements',
                'Loops and iterations', 'Automatic HTML escaping for security', 'Filters and custom functions'
            ], example: {
                codeExample: {code: '<h1>Welcome, {{ username }}</h1>'},
                explanation: 'The placeholder `{{ username }}` is replaced with actual data when the page is rendered.'
            }
        }]
    }, {
        title: 'Why Flask is Called a Micro Framework', definitions: [
            'Flask is often referred to as a micro framework because it provides only the essential components required for web development.', 
            'Unlike larger frameworks, Flask does not impose a specific project structure or include built-in tools for every functionality.', 
            'However, "micro" does not mean limited. Flask can be extended with additional packages and libraries to support advanced features.',
            <>Flask Includes:<ul>
                <li>✔ URL routing</li><li>✔ Request handling</li><li>✔ Template rendering</li>
                <li>✔ Session management</li><li>✔ Development server</li><li>✔ Debugging support</li>
            </ul></>, 
            <>Flask Does Not Include:<ul>
                <li>✘ Database abstraction layer (ORM)</li><li>✘ Form validation tools</li>
                <li>✘ Authentication systems</li><li>✘ Administrative interfaces</li>
            </ul></>,
            'Developers can choose their preferred tools and integrate them as needed.'
        ]
    }, {
        title: 'Popular Flask Extensions', definition: 'Flask\'s extensibility is one of its strongest advantages. Some commonly used extensions include:', table: {
            equalWidth: true, th: ['Extension', 'Purpose'], td: [
                ['Flask-SQLAlchemy', 'Database management and ORM'],['Flask-WTF', 'Form creation and validation'],
                ['Flask-Login', 'User authentication and session management'],['Flask-Mail', 'Sending emails'],
                ['Flask-Migrate', 'Database migrations'],['Flask-RESTful', 'Building REST APIs'],
                ['Flask-Caching', 'Application caching'],['Flask-JWT-Extended', 'JWT-based authentication'],
            ]
        }
    }, {
        title: "Key Features of Flask", nestedDefinitions: [
            {name: <strong>1. Lightweight and Minimal</strong>, list: [{name: 'Flask provides only the essentials, making it easy to learn and quick to develop with.'}]},
            {name: <strong>2. Flexible Architecture</strong>, list: [{name: 'Developers can choose their own libraries, database systems, and project structure.'}]},
            {name: <strong>3. Built-in Development Server</strong>, list: [{name: 'Flask includes a development server that simplifies testing and debugging.'}]},
            {name: <strong>4. REST API Development</strong>, list: [{name: 'Flask is widely used to create RESTful APIs and backend services.'}]},
            {name: <strong>5. Scalable</strong>, list: [{name: 'Applications can start small and grow into enterprise-level systems.'}]},
            {name: <strong>6. Extensive Extension Support</strong>, list: [{name: 'Hundreds of extensions are available to add functionality without modifying the core framework.'}]},
            {name: <strong>7. Easy Learning Curve</strong>, list: [{name: 'Its simple syntax makes Flask an excellent choice for beginners learning web development.'}]},
        ]
    }, {
        title: 'Advantages of Flask', definitions: [
            'Simple and easy to learn', 'Lightweight and fast', 'Highly customizable', 'Excellent documentation',
            'Strong community support', 'Ideal for APIs and microservices', 'Supports rapid application development', 
            'Easily integrates with databases and third-party services',
        ]
    }, {
        title: 'Applications of Flask', definition: 'Flask is commonly used for:', definitions: [
            'Dynamic websites', 'RESTful APIs', 'Machine Learning model deployment', 'Data dashboards',
            ' E-commerce platforms', 'Content management systems', 'Microservices architecture', 'Cloud-based applications',
        ]
    }
]

/*
# Conclusion

Flask is one of the most popular Python web frameworks because it combines simplicity, flexibility, and scalability. 
Its lightweight core, powerful extensions, and developer-friendly design make it suitable for beginners and professionals alike. 
Whether you are building a simple website, a REST API, or a large-scale web application, Flask provides a solid and efficient foundation for modern web development.

*/