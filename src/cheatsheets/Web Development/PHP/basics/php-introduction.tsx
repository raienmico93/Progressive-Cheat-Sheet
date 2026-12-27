import { type Components } from "../../../../components/Documentation";

export const PHPIntro: Components[] = [
    {
        title: 'What is PHP?',
        definitions: [
            `PHP is a widely used open-source server-side scripting language designed primarily for web development.`,
            `It enables developers to create dynamic and interactive websites by generating content on the server before it is sent to a user's browser.`,
            `PHP was originally created by Rasmus Lerdorf in 1994.`,
            `Initially, PHP stood for "Personal Home Page", but it later evolved into the recursive acronym "PHP: Hypertext Preprocessor."`,
            `The project began in 1993 when Lerdorf developed a collection of Common Gateway Interface (CGI) programs in C to manage his personal website.`,
            `As the project grew, he expanded its capabilities to process web forms and interact with databases.`,
            `This early implementation became known as PHP/FI (Personal Home Page/Forms Interpreter).`,
            `Today, PHP powers millions of websites and web applications worldwide.`,
            `It remains one of the most popular technologies for server-side web development because of its simplicity, flexibility, and extensive ecosystem.`
        ]
    }, {
        title: 'Evolution of PHP',
        nestedDefinitions: [
            {name: 'PHP 1.0 (1994)', list: [
                {name: 'Created by Rasmus Lerdorf.'}, 
                {name: 'Consisted of a simple collection of CGI scripts written in C.'}, 
                {name: 'Known as Personal Home Page Tools.'}]}, 
            {name: 'PHP 2.0 (1996)', list: [
                {name: 'Introduced as PHP/FI.'}, 
                {name: 'Added support for:', list: [
                    {name: 'Cookies'},
                    {name: 'User-defined functions'},
                    {name: 'Database connectivity (DBM, mSQL, Postgres95)'},
                    {name: 'Form processing'}]}, ]}, 
            {name: 'PHP 3.0 (1998)', list: [
                {name: 'Rewritten by Zeev Suraski and Andi Gutmans.'}, 
                {name: 'Introduced the modern meaning of PHP: PHP: Hypertext Preprocessor.'}, 
                {name: 'Added:', list: [
                    {name: 'Improved database support'},
                    {name: 'APIs and protocols integration'},
                    {name: 'Object-Oriented Programming (OOP) capabilities'},
                    {name: 'More consistent syntax'}]}]}, 
            {name: 'PHP 4.0 (2000)', list: [
                {name: 'Powered by the Zend Engine.'}, 
                {name: 'Introduced:', list: [
                    {name: 'Session management'},
                    {name: 'Output buffering'},
                    {name: 'Enhanced security features'},
                    {name: 'Improved performance'}]}, ]}, 
            {name: 'PHP 5.0 (2004)', list: [
                {name: 'Built on Zend Engine 2.'}, 
                {name: 'Major improvements to Object-Oriented Programming.'}, 
                {name: 'Added:', list: [
                    {name: 'Better exception handling'},
                    {name: 'Access modifiers'},
                    {name: 'Interfaces and abstract classes'},
                    {name: 'Strengthened support through projects such as PEAR and PECL.'}]}]}, 
            {name: 'PHP 7.0 (2015)', list: [
                {name: 'Developed under the PHP Next Generation (PHPNG) project.'}, 
                {name: 'Introduced Zend Engine 3.'}, 
                {name: 'Key improvements:', list: [
                    {name: 'Significant performance gains'}, 
                    {name: 'Lower memory consumption'}, 
                    {name: 'Scalar type declarations'}, 
                    {name: 'Return type declarations'}, 
                    {name: 'Anonymous classes'}]}]}, 
            {name: 'PHP 8.0 (2020)', list: [
                {name: 'A major release featuring:', list: [
                    {name: 'Just-In-Time (JIT) compilation'},
                    {name: 'Union types'},
                    {name: 'Attributes (Annotations)'},
                    {name: 'Match expressions'},
                    {name: 'Named arguments'}
                ]}, 
                {name: 'Delivered substantial improvements in speed and developer productivity.'}]}, 
            {name: 'Modern PHP Versions', list: [
                {name: 'PHP continues to evolve with new features, performance enhancements, and security updates.'},
                {name: 'Recent releases introduced property hooks, improved object handling, enhanced type safety, and additional language improvements.'},
                {name: 'As of 2026, PHP 8.5 is the latest supported release, while PHP 8.4 remains widely used and actively maintained.'}]
            }
        ]
    }, {
        title: 'How PHP Works',
        definition: 'PHP executes on the server before the web page reaches the user\'s browser.',
        definitions: [
            <>PHP Execution Process<ol>
                <li>A user requests a PHP page through a web browser.</li>
                <li>The web server receives the request.</li>
                <li>The server locates the requested PHP file.</li>
                <li>The PHP interpreter processes the PHP code.</li>
                <li>PHP generates output, usually HTML.</li>
                <li>The generated HTML is returned to the web server.</li>
                <li>The web server sends the HTML response to the browser.</li>
                <li>The browser renders and displays the webpage.</li>
            </ol></>,
            <>Workflow Diagram <ol>
                <li>User Browser</li>
                <li>Web Server</li>
                <li>PHP Interpreter</li>
                <li>HTML Output</li>
                <li>Web Server</li>
                <li>Browser Display</li>
            </ol></>
        ]
    }, {
        title: 'Why Use PHP?',
        definitions: [
            `PHP runs efficiently on Windows, Linux, and macOS, making it suitable for projects of all sizes.`,
            <>PHP remains one of the most popular choices for web development because it offers:<ul>
                <li>Easy-to-learn syntax</li>
                <li>Open-source and free to use</li>
                <li>Cross-platform compatibility</li>
                <li>Excellent database integration</li>
                <li>Large developer community</li>
                <li>Extensive documentation and learning resources</li>
                <li>Strong performance in modern versions</li>
                <li>Compatibility with most hosting providers</li>
            </ul></>
        ]
    }, {
        title: 'PHP Application Areas',
        definition: 'PHP is versatile and can be used in various domains:',
        nestedDefinitions: [
            {name: <strong>1. Dynamic Web Development</strong>, list: [
                {name: 'Content management systems (CMS)'}, {name: 'Blogs and news portals'}, {name: 'E-commerce platforms'}, {name: 'Social networking sites'}
            ]},
            {name: <strong>2. Database-Driven Applications</strong>, list: [
                {name: 'User management systems'}, {name: 'Inventory management'}, {name: 'Customer relationship management (CRM)'}
            ]},
            {name: <strong>3. REST APIs and Web Services</strong>, list: [
                {name: 'JSON APIs'}, {name: 'XML services'}, {name: 'Backend services for mobile applications'}]},
            {name: <strong>4. Command-Line Applications</strong>, list: [
                {name: 'PHP includes a Command Line Interface (CLI), allowing developers to create scripts and automation tools.'},]},
            {name: <strong>5. Desktop Applications</strong>, list: [
                {name: 'Using extensions such as PHP-GTK, developers can build graphical desktop applications.'}, ]},
            {name: <><strong>6. File Processing</strong> - PHP can generate and manipulate:</>, list: [
                {name: 'PDF files'}, {name: 'Images'}, {name: 'CSV files'},{name: 'XML documents'}]},
            {name: <><strong>7. Network and Communication Services</strong> - PHP supports protocols including:</>, list: [
                {name: 'HTTP'}, {name: 'FTP'}, {name: 'LDAP'}, {name: 'IMAP'}, {name: 'POP3'}, {name: 'SNMP'}, {name: 'NNTP'}, {name: 'COM'}]},
        ]
    }, {
        title: 'Key Features of PHP',
        nestedDefinitions: [
            {name: <><strong>File Handling</strong> - PHP can:</>, list: [
                {name: 'Create files'}, {name: 'Read files'}, {name: 'Write files'}, {name: 'Update files'}, {name: 'Delete files'},]},
            {name: <><strong>Form Processing</strong> - PHP efficiently handles:</>, list: [
                {name: 'Form submissions'}, {name: 'User input validation'}, {name: 'Data processing'},]},
            {name: <><strong>Database Integration</strong> - Supports popular databases such as:</>, list: [
                {name: 'MySQL'}, {name: 'PostgreSQL'}, {name: 'SQLite'}, {name: 'Oracle'}, {name: 'Microsoft SQL Server'},]},
            {name: <><strong>Session and Cookie Management</strong></>, list: [
                {name: 'Track user activity'}, {name: 'Maintain login sessions'}, {name: 'Store user preferences'}]},
            {name: <><strong>Security Features</strong> - PHP provides tools for:</>, list: [
                {name: 'Password hashing'}, {name: 'Data encryption'}, {name: 'Input validation'}, {name: 'Access control'}]},
            {name: <><strong>Email Handling</strong></>, list: [
                {name: 'Send automated emails directly from PHP applications.'},]},
            {name: <><strong>Rich Ecosystem</strong> - Developers can leverage thousands of packages through:</>, list: [
                {name: 'PEAR Official Website'}, {name: 'Composer Official Website'},]},
        ]
    }
]

/*
PHP vs Other Programming Languages
Feature	PHP	Python	JavaScript	Java
Type	Server-side Scripting	General-purpose	Client-side & Backend	General-purpose
Primary Use	Web Development	AI, Automation, Web	Frontend & Backend	Enterprise Applications
Syntax	Simple, C-like	Clean and Readable	Dynamic and Event-Driven	Strict and Verbose
Performance	Fast (PHP 7/8+)	Moderate	Fast (Node.js)	High but Resource Intensive
Learning Curve	Easy	Easy	Moderate	Moderate to Difficult
Database Support	Excellent	Excellent	Good	Excellent
Hosting Availability	Very High	High	High	Moderate


Conclusion
PHP has evolved from a small personal project into one of the world's most influential web development technologies. 
Its simplicity, strong performance, extensive database support, and large ecosystem make it an excellent choice for developing dynamic websites, APIs, content management systems, and enterprise-grade web applications.
Whether you are a beginner learning web development or an experienced developer building scalable applications, PHP remains a reliable and powerful programming language in the modern web ecosystem.*/