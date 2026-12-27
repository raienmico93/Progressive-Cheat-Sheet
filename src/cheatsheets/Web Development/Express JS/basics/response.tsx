import { type Components } from "../../../../components/Documentation"

export const ExjsResponse: Components[] = [
    {
        title: 'What is Response?',
        definitions: [
            `The Express.js res (Response) object represents the HTTP response that an Express server sends back when it receives an HTTP request.`,
            `It features an enhanced version of Node's native response utilities, providing developers with chainable, high-level methods to send data, status codes, cookies, and file streams back to a client application.`,
        ]
    }, {
        title: 'Response Properties',
        lists: [
            {
                title: 'res.headers', definition: 'A Boolean property that indicates if the HTTP headers were already sent to the client.',
                example: {
                    codeExample: {
                        code: `app.get('/data', (req, res) => {
    console.log(res.headersSent); // false
    res.send('Hello');
    console.log(res.headersSent); // true
});`
                    },
                    explanations: [
                        `Express flips this to true once data leaves the server. `,
                        `Use it in custom error handlers to prevent "Headers already sent" app crashes.`
                    ]
                }
            }, {
                title: 'res.locals', definition: 'An object scoped to the current request used to store and pass variables through middleware.',
                example: {
                    codeExample: {
                        code: `app.use((req, res, next) => {
    res.locals.user = { name: 'Alex', role: 'Admin' };
    next();
});

app.get('/dashboard', (req, res) => {
    res.send(\`Welcome $\{res.locals.user.name}\`);
});`
                    },
                    explanations: [
                        `This object exposes data directly to view engines (like EJS or Pug) or down-stream middleware functions.`,
                        `It automatically clears out when the request cycle ends.`
                    ]
                }
            }, {
                title: 'res.req', definition: 'A direct reference back to the original HTTP Request (req) object.',
                example: {
                    codeExample: {
                        code: `app.get('/test', (req, res) => {
    const originalUrl = res.req.url;
    res.send(\`You requested: $\{originalUrl}\`);
});`
                    },
                    explanation: `Useful inside custom response methods or independent helper utilities where only the res object was passed as an argument.`
                }
            }, {
                title: 'res.statusCode', definition: 'A standard Node.js property to get or set the HTTP status code before headers are flushed.',
                example: {
                    codeExample: {
                        code: `app.get('/broken', (req, res) => {
    res.statusCode = 500;
    res.end('Internal Server Error');
});`
                    },
                    explanation: `Modifies the response code directly. While res.status(500) is the chained Express standard, res.statusCode interacts directly with Node's underlying HTTP layer.`
                }
            }
        ]
    }, {
        title: 'Response Methods',
        lists: [
            {
                title: '', definition: '',
                example: {
                    codeExample: {
                        code: ``
                    },
                    outputExample: {outputImage: ``},
                    explanations: [
                        ``,
                        ``
                    ]
                }
            }, {
                title: '', definition: '',
                example: {
                    codeExample: {
                        code: ``
                    },
                    outputExample: {outputImage: ``},
                    explanations: [
                        ``,
                        ``
                    ]
                }
            }
        ]
    }
]

