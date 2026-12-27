import { type Components } from "../../../../components/Documentation"

export const Intro: Components[] = [
    {
        title: 'What is Node.js?',
        definitions: [
            `Node.js Official Website is an open-source, cross-platform JavaScript runtime environment that allows JavaScript to run outside a web browser.`,
            <>Instead of only writing browser code, developers can also create:
            <ul>
                <li>Web servers</li>
                <li>APIs</li>
                <li>Real-time applications</li>
                <li>Command-line tools</li>
                <li>Database applications</li>
                <li>Full-stack applications</li>
            </ul></>,
            <>Node.js uses the Google Chrome <strong>V8 JavaScript engine</strong>, which compiles JavaScript into machine code for fast execution.</>
        ]
    }, {
        title: 'Why Node.js is fast',
        definition: `Traditional servers often create a new thread for every request. Node.js works differently:`,
        definitions: [
            `It uses a single process`,
            `Uses non-blocking I/O`,
            `Uses asynchronous operations`,
            `Uses an event-driven architecture`
        ],
    }, {
        title: 'Example',
        definition: <>
        If Node.js needs to read a file or query a database, it does not stop and wait. It continues processing other requests and returns to the task when the result is ready.<br/>
        This allows Node.js to handle thousands of users simultaneously.
        </>
    }, {
        title: 'Main advantages of Node.js',
        definitions: [
            `JavaScript can be used on both frontend and backend`,
            `High performance through the V8 engine`,
            `Handles many concurrent connections efficiently`,
            `Large ecosystem through npm`,
            `Supports modern JavaScript features (ECMAScript)`
        ]
    }, {
        title: 'Simple Node.js "Hello World" server',
        example: {
            codeExample: {
                code: `const { createServer } = require('http');

const hostname = '127.0.0.1';
const port = 3000;

const server = createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello World');
});

server.listen(port, hostname, () => {
    console.log(\`Server running at http://$\{hostname}:$\{port}/\`);
});`
            }
        }
    }, {
        title: 'How to run it',
        example: {
            codeExamples: [
                {
                    description: 'Save the file as',
                    code: 'server.js'
                },{
                    description: 'Open a terminal',
                    code: 'node server.js'
                },{
                    description: 'Then open',
                    code: 'http://127.0.0.1:3000'
                },{
                    description: 'You should see',
                    code: 'Hello World'
                },
            ]
        }
    }, {
        title: 'Browser vs Node.js',
        definition: 'A simple way to think about Node.js is:',
        table: {
            equalWidth: true,
            th: ['Features', 'Browser JavaScript', 'Node.js JavaScript'],
            td: [
                ['Output', 'Runs web pages', 'Runs applications and servers']
            ]
        }
    }
]
