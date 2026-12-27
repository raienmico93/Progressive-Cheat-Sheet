import { type Components } from "../../../../components/Documentation"

export const NJSHttp: Components[] = [
    {
        title: 'What is HTTP Module?',
        definition: `The http module is a built-in Node.js module used to create web servers and handle HTTP requests and responses without using external frameworks like Express.`
    }, {
        title: 'Importing the http Module',
        definition: 'The http module is built into Node.js and does not require installation. Gives access to file system methods',
        example: {codeExample: {code: `const http = require('http');`}}
    }, {
        title: 'Creating a Basic HTTP Server',
        definition: 'An HTTP server listens for client requests and sends responses. ',
        example: {
            codeExample: {code: `const http = require('http');

const port = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.write('Hello World');
    res.end();
});

server.listen(port, () => console.log(\`Server running at http://localhost:\${port\}/\`));`},
            outputExample: {description: 'http://localhost:3000/', outputCode: `Hello World`},
            explanations: [
                <><strong>res.writeHead(statusCode, headers):</strong> Sets the HTTP status (e.g., 200 for OK) and metadata about the content.</>,
                <><strong>res.write(data):</strong> Sends a chunk of data to the client.</>,
                <><strong>res.end():</strong> Signals to the server that all headers and body have been sent; the server should consider this message complete.</>,
                <><strong>server.listen(port):</strong> Binds the server to a specific port to begin accepting requests.</>
            ]
        }
    }, {
        title: 'Request Object',
        definition: 'The request object contains information about the incoming client request.',
        example: {
            codeExample: {
                code: `const http = require('http');

const port = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    
    res.write(\`HEADERS: $\{req.headers}\\n\`);
    res.write(\`METHOD: $\{req.method}\\n\`);
    res.write(\`URL: $\{req.url}\\n\`);

    res.end();
});

server.listen(port, () => console.log(\`Server running at http://localhost:$\{port\}/\`));`
            },
            outputExample: {
                outputCode: `HEADERS: [object Object]
METHOD: GET
URL: /`
            }
        },
        lists: [
            {
                title: 'req.method',
                definition: `A string containing the HTTP method (verb) used for the request (e.g., 'GET', 'POST', 'DELETE').`,
                example: {
                    codeExample: {code: `if (req.method === 'POST') {
    // Handle form submission or data creation
} else if (req.method === 'GET') {
    // Fetch and serve data
}`},
                    explanation: 'Allows the server to perform different logic based on the action requested by the client.'
                }
            }, {
                title: 'req.url',
                definition: `The request URL string, typically including everything after the hostname.`,
                example: {
                    codeExample: {code: `console.log(req.url); // Outputs "/profile?id=123"`},
                    explanation: 'Essential for routing requests to different parts of your application.'
                }
            }, {
                title: 'req.headers',
                definition: `An object containing the HTTP headers sent by the client.`,
                example: {
                    codeExample: {code: `const userAgent = req.headers['user-agent'];
const contentType = req.headers['content-type'];\n
console.log(\`Browser: $\{userAgent\}, Sending: $\{contentType\}\`);`},
                    explanation: 'All header keys are automatically converted to lowercase by Node.js for consistent access.'
                }
            }, {
                title: 'req.statusCode',
                definition: `Only populated on requests received from an http.ClientRequest (when Node.js acts as a client making an external API call).`,
                example: {
                    codeExample: {code: `res.writeHead(200, { 'Content-Type': 'application/json' });\nres.end(JSON.stringify({ message: "Success!" }));`},
                    explanation: 'In a standard server setup, you set the status code on the response object (res). You only read req.statusCode when your Node.js application fetches data from an external server.'
                }
            }, {
                title: 'req.statusMessage',
                definition: `Contains the text message corresponding to the HTTP status code.`,
                example: {
                    codeExample: {code: `const server = http.createServer((req, res) => {
  // Read the status message (e.g., 'OK' sent by the client)
  console.log(\`Incoming Request Status Message: $\{req.statusMessage}\`);

  res.writeHead(200, 'All good'); 
  res.end('Request processed.');
});`},
                    explanation: 'Like statusCode, this belongs to the response stream of an external request. It gives human-readable context to the numerical code (e.g., "OK" for 200, "Created" for 201).'
                }
            }, {
                title: 'req.socket',
                definition: `The underlying net.Socket object associated with the connection.`,
                example: {
                    codeExample: {code: `const clientIp = req.socket.remoteAddress;`},
                    explanation: 'Provides low-level network details like the client\'s IP address and port.'
                }
            },
        ]
    }, {
        title: 'Response Object',
        definition: `The res (Response Object) in the Node.js HTTP module represents the server's response sent back to the client (browser, mobile app, API client, etc.).`,
        example: {
            codeExample: {
                code: `const http = require('http');

const port = 3000;

const server = http.createServer((req, res) => {
    // res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.statusCode = 200;
    res.setHeader("Content-Type","text/plain");
    
    res.write('Welcome to Home Page');

    res.end();
});

server.listen(port, () => {
    console.log(\`Server running at http://localhost:$\{port\}/\`);
});`
            },
            outputExample: {outputCode: `Welcome to Home Page`}
        },
        lists: [
            {
                title: 'res.statusCode',
                definition: `A number representing the HTTP status code (e.g., 200 for success, 404 for not found).`,
                example: {
                    codeExample: {code: `res.statusCode = 404;`},
                    explanation: 'Sets the status code before headers are sent to the client.'
                }
            }, {
                title: 'res.statusMessage',
                definition: `A string that sets a custom status message.`,
                example: {
                    codeExample: {code: `res.statusMessage = 'Not Found Custom Message';`},
                    explanation: 'Modifies the default reason phrase associated with the status code.'
                }
            }, {
                title: 'res.headersSent',
                definition: `A boolean property that is true if the HTTP headers have been sent to the client.`,
                example: {
                    codeExample: {code: `if (!res.headersSent) { \n    res.setHeader('X-Foo', 'bar'); \n}`},
                    explanation: 'Useful for checking if you can still modify headers before the response starts.'
                }
            }, {
                title: 'res.setHeader(name, value)',
                definition: `Sets a single header value for implicit headers.`,
                example: {
                    codeExample: {code: `res.setHeader('Content-Type', 'text/html');`},
                    explanation: 'Prepares a header but doesn\'t send it immediately. If the header already exists, it is replaced.'
                }
            }, {
                title: 'res.writeHead(statusCode[, statusMessage][, headers])',
                definition: `Sends a response header to the request, including the status code and all specified headers at once.`,
                example: {
                    codeExample: {code: `res.writeHead(200, {'Content-Type': 'application/json'});`},
                    explanation: 'This method must only be called once and is typically used to finalize the header block.'
                }
            }, {
                title: 'res.write(chunk[, encoding][, callback])',
                definition: `Sends a chunk of the response body.`,
                example: {
                    codeExample: {code: `res.write('Part 1 of the data...');`},
                    explanation: 'Can be called multiple times to stream large amounts of data to the client.'
                }
            }, {
                title: 'res.end([data][, encoding][, callback])',
                definition: `Signals to the server that all response headers and body have been sent.`,
                example: {
                    codeExample: {code: `res.end('Final Hello World!');`},
                    explanation: 'Required for every response. If you don\'t call it, the connection will remain open and the client will hang.'
                }
            }, 
        ]
    }, {
        title: 'Commom HTTP Status Code',
        lists: [
            {
                title: '200 OK',
                definition: 'The standard response for a successful HTTP request. The payload contains the requested resource.',
                example: {
                    codeExample: {code: `res.status(200).json({ message: "Request successful!" });`},
                    explanation: 'Used heavily for GET requests where the server returns user data or a list of items.'
                }
            }, {
                title: '201 Created',
                definition: 'The request was fulfilled, resulting in a new resource being created (typically via a POST or PUT request).',
                example: {
                    codeExample: {code: `res.status(201).json({ id: 10, name: "New User" });`},
                    explanation: ' Sent immediately after successfully inserting a new user, document, or row into a database.'
                }
            }, {
                title: '301 Moved Permanently',
                definition: 'The target resource has been assigned a new, permanent URI. Future requests should use the new URI.',
                example: {
                    codeExample: {code: `res.redirect(301, '/new-endpoint');`},
                    explanation: 'Used when restructuring a website or API to ensure clients update their bookmarked links.'
                }
            }, {
                title: '304 Not Modified',
                definition: 'Tells the client that the response has not been modified, so the client should continue to use the cached version.',
                example: {
                    codeExample: {code: `res.status(304).end();`},
                    explanation: 'Saves bandwidth by not re-sending assets (like images or stylesheets) if the client already has the latest version. '
                }
            }, {
                title: '400 Bad Request',
                definition: 'The server cannot or will not process the request due to a client error (e.g., malformed request syntax, invalid payload).',
                example: {
                    codeExample: {code: `res.status(400).json({ error: "Missing required 'email' field" });`},
                    explanation: 'Used when required body parameters or query strings are missing/invalid.'
                }
            }, {
                title: '401 Unauthorized',
                definition: 'The client must authenticate itself to get the requested response.',
                example: {
                    codeExample: {code: `res.status(401).json({ error: "Invalid or missing Bearer Token" });`},
                    explanation: 'Returned when the user is not logged in or their session/JWT has expired.'
                }
            }, {
                title: '403 Forbidden',
                definition: 'The client does not have access rights to the content. The server knows who the client is, but refuses to authorize the action.',
                example: {
                    codeExample: {code: `res.status(403).json({ error: "Admin privileges required" });`},
                    explanation: 'Triggered when an authenticated standard user tries to access routes meant only for administrators.'
                }
            }, {
                title: '404 Not Found',
                definition: 'The server cannot find the requested resource.',
                example: {
                    codeExample: {code: `res.status(404).json({ error: "User not found" });`},
                    explanation: 'Returned if a client asks for a non-existent route or queries a database ID that does not exist.'
                }
            }, {
                title: '500 Internal Server Error',
                definition: 'The server has encountered a situation it does not know how to handle.',
                example: {
                    codeExample: {code: `catch (err) { \n    res.status(500).json({ error: "Database connection failed" }); \n}`},
                    explanation: 'The universal "something broke" response. It is usually triggered inside a try/catch block or by an uncaught exception.'
                }
            }, {
                title: '502 Bad Gateway',
                definition: 'The server, while acting as a gateway or proxy, received an invalid response from the inbound server it accessed to fulfill the request.',
                example: {
                    codeExample: {code: `res.status(502).end();`},
                    explanation: 'Usually happens when your Node.js application process crashes or is offline, and the upstream server (like Nginx) cannot reach it. '
                }
            }, 
        ]
    }, {
        title: 'Basic Routing',
        definition: '',
        example: {
            codeExample: {
                code: `const http = require('http');

const port = 3000;

const server = http.createServer((req, res) => {
    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Welcome to the Home Page');
    } 
    else if (req.url === '/about' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('About Us');
    } 
    else {
        res.writeHead(404);
        res.end('Not Found');
    }
});\n
server.listen(port, () => {
    console.log(\`Server running at http://localhost:$\{port\}/\`);
});`
            },
            outputExamples: [
                {description: 'http://localhost:3000/', outputCode: `Welcome to the Home Page`},
                {description: 'http://localhost:3000/about', outputCode: `About Us`}
            ],
            explanations: [
                `The http.createServer() method takes a callback with req (request) and res (response) objects.`,
                `We use conditional logic (if/else) to match the path and send a specific response.`
            ]
        },
    }
]
