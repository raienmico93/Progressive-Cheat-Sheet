import { type Components } from "../../../../components/Documentation"

export const ExjsMiddleware: Components[] = [
    {
        title: 'What is Middleware?',
        definition: 'Express.js middleware functions are functions that have access to the request object (req), the response object (res), and the next middleware function in the application’s request-response cycle (usually denoted by next).',
        example: {
            syntaxes: [
                {description: 'Default Function', codeSyntax: `function middlewareName(req, res, next) {\n    // Do something\n    next();\n}`},
                {description: 'Arrow Function', codeSyntax: `const middlewareName = (req, res, next) => {\n    // Do something\n    next();\n}`}
            ]
        }
    }, {
        title: 'Application-Level Middleware',
        definitions: [
            `Application-level middleware binds to an instance of the express() object using app.use() or app.METHOD() (such as app.get() or app.post()).`,
            `It executes for every incoming request or for specific routes defined at the application level.`
        ],
        lists: [
            {
                title: 'Universal Execution Middleware',
                definition: 'This middleware runs for every single incoming request, regardless of the HTTP method or URL path. It is placed at the top of the file before any route definitions.',
                example: {
                    codeExample: {
                        code: `const express = require('express');
const app = express();

app.use((req, res, next) => {
    console.log(\`$\{new Date().toISOString()} - $\{req.method} $\{req.url}\`);
    next(); 
});

app.get('/', (req, res) => {
    res.send('Home Page');
});

app.get('/about', (req, res) => {
    res.send('About Page');
});

app.listen(3000, () => console.log('http://localhost:3000'))`
                    },
                    outputExample: {outputCode: `2026-05-30T07:06:26.063Z - GET /\n2026-05-30T07:06:30.541Z - GET /about`},
                    explanations: [
                        `app.use(): Registers the middleware globally for all routes.`,
                        `req, res, next: The standard arguments representing the Request object, Response object, and the next middleware function in the stack.`,
                        `next(): Essential function call that passes control to the next middleware or route handler. If omitted, the request will hang indefinitely.`
                    ]
                }
            }, {
                title: 'Path-Specific Middleware',
                definition: 'This middleware executes only when a request matches a specific base URL path. It applies to all HTTP verbs (GET, POST, PUT, etc.) targeted at that path.',
                example: {
                    codeExample: {
                        code: `app.use('/admin', (req, res, next) => {
    console.log('Admin section accessed');
    next();
});

app.get('/admin/dashboard', (req, res) => {
    res.send('Admin Dashboard');
});

app.get('/user', (req, res) => {
    res.send('User Page');    // This will NOT trigger the middleware
});`
                    },
                    explanations: [
                        `'/admin': The target base path filter.`,
                        `This triggers for /admin, /admin/dashboard, or /admin/settings, but will not trigger for /profile or /about.`,
                    ]
                }
            },
        ]
    }, {
        title: 'Route-Level Middleware',
        definitions: [
            `Route-level middleware works exactly like application-level middleware, but it is bound to an instance of express.Router().`,
            `This allows you to isolate middleware logic to specific route paths or groups of routes.`
        ],
        lists: [
            {
                title: 'Core Definition & Router Setup',
                definition: 'Route-level middleware restricts execution to a specific router instance. You load it using router.use() or by passing it directly to HTTP verb methods (router.get(), router.post()).',
                example: {
                    codeExample: {
                        code: `const express = require('express');
const app = express();
const router = express.Router();

// Route-level middleware applied to all routes in this router
router.use((req, res, next) => {
    console.log('Router-specific activity logged.');
    next();
});

// A route handled by the router
router.get('/dashboard', (req, res) => {
    res.send('Welcome to the Dashboard');
});

// Bind the router to the application
app.use('/admin', router);

app.listen(3000);`
                    },
                    outputExamples: [
                        {description: 'Request', outputCode: `GET /admin/dashboard`},
                        {outputCode: `Router-specific activity logged.`}
                    ],
                    explanations: [
                        <><strong>express.Router()</strong>: Creates an isolated instance of a router acting as a mini-app.router.</>,
                        <><strong>use()</strong>: Runs the middleware function for every incoming request hitting /admin.</>,
                        <><strong>Scope isolation</strong>: This middleware will not execute for routes defined directly on app (e.g., app.get('/home')).</>,
                        <><strong>app.use('/admin', router)</strong>: Mounts the router. The /dashboard route becomes accessible at /admin/dashboard.</>
                    ]
                }
            }, 
        ]
    }, {
        title: 'Error-Handling Middleware',
        definitions: [
            `Error-handling middleware is a specialized type of middleware designed specifically to catch, log, and respond to errors that occur during the request-response lifecycle. `,
            `To function correctly, it must follow a strict structural requirement: it must declare exactly four parameters: (err, req, res, next).`,
            `Omitting the next or any other parameter will cause Express to interpret it as a regular route-handling middleware instead, causing the app to fail to intercept thrown errors.`
        ],
        lists: [
            {
                title: 'Basic Synchronous Error Handling',
                definition: 'Express automatically intercepts thrown runtime errors within synchronous route handlers and forwards them to the active error-handling middleware.',
                example: {
                    codeExample: {
                        code: `const express = require('express');
const app = express();

// Synchronous route throwing an error
app.get('/sync-error', (req, res) => {
  throw new Error('Something went wrong in our sync route!');
});

// Centralized error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: err.message });
});`
                    },
                    explanations: [
                        `The Trigger: When /sync-error is hit, the JavaScript execution throws an instance of Error.`,
                        `The Interception: Express catches this synchronous exception internally without crashing the server thread.`,
                        `The Delivery: The framework bypasses normal routes and jumps straight down to the custom middleware containing four arguments, which safely returns a clean JSON error schema to the client.`
                    ]
                }
            }, {
                title: 'Asynchronous Error Handling (Callbacks & Promises)',
                definitions: [
                    'Asynchronous code executing outside the direct execution context of Express (like database operations or file system access) cannot be auto-caught in Express 4.x. It requires manually passing the error via the next(err) function.',
                    'Note: Starting with Express 5, returned promise rejections route automatically, but next(err) remains standard for callback setups.'
                ],
                example: {
                    codeExample: {
                        code: `const fs = require('fs');

// Asynchronous handler using callback mechanics
app.get('/async-error', (req, res, next) => {
  fs.readFile('/non-existent-file.txt', (err, data) => {
    if (err) {
      // Must pass the error to next() to trigger the error middleware
      return next(err); 
    }
    res.send(data);
  });
});`
                    },
                    explanations: [
                        `The Trigger: The file system attempts to open a missing path, triggering the callback with an initialized err object.`,
                        `The Delivery: Invoking next(err) tells Express to immediately halt ordinary route resolution and pass control to the global error middleware block.`,
                        `The Prevention: Failing to call next(err) inside an asynchronous callback keeps the request permanently hanging until the client times out.`
                    ]
                }
            }
        ]
    }, {
        title: 'Built-in Middleware',
        definitions: [
            `Express.js includes built-in middleware functions based on body-parser and serve-static.`,
            `They handle incoming requests and static files without requiring external packages.`
        ],
        lists: [
            {
                title: 'express.json()',
                definition: 'Parses incoming requests with JSON payloads. It populates req.body with the parsed object.',
                example: {
                    codeExample: {
                        code: `const express = require('express');
const app = express();

// Enable JSON parsing middleware
app.use(express.json());

app.post('/api/users', (req, res) => {
    // Access parsed JSON data
    const userName = req.body.name; 
    res.status(201).send(\`User $\{userName} created.\`);
});

app.listen(3000);`
                    },
                    explanations: [
                        `app.use(express.json()) intercepts all incoming requests.`,
                        `It checks the Content-Type header for application/json.If matched, it reads the stream, parses it, and attaches it to req.body.`,
                        `Without this, req.body returns undefined.`
                    ]
                }
            }, {
                title: 'express.urlencoded()',
                definition: 'Parses incoming requests with URL-encoded payloads (typically from HTML <form> submissions).',
                example: {
                    codeExample: {
                        code: `const express = require('express');
const app = express();

// Enable URL-encoded parsing middleware
app.use(express.urlencoded({ extended: true }));

app.post('/submit-form', (req, res) => {
    // Access form fields
    const email = req.body.email;
    res.send(\`Form received for: $\{email}\`);
});

app.listen(3000);`
                    },
                    explanations: [
                        `It targets requests with the application/x-www-form-urlencoded content type.`,
                        `The { extended: true } option uses the qs library.This allows you to parse rich objects and arrays instead of just flat strings.`,
                        `Setting { extended: false } uses the native querystring library instead.`
                    ]
                }
            }, {
                title: 'express.static()',
                definition: 'Serves static assets such as HTML files, images, CSS files, and JavaScript files.',
                example: {
                    codeExample: {
                        code: `const express = require('express');
const path = require('path');
const app = express();

// Serve assets from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));

app.listen(3000);`
                    },
                    explanations: [
                        `It maps URL paths directly to the files inside the specified directory.`,
                        `If a file named public/images/logo.png exists, you can access it via http://localhost:3000/images/logo.png.`,
                        `It handles HTTP caching headers automatically for optimized file delivery.`,
                        `Using path.join(__dirname, 'public') ensures absolute paths, preventing directory resolution bugs.`
                    ]
                }
            }, {
                title: 'express.text()',
                definition: 'Parses incoming request payloads into a raw string format.',
                example: {
                    codeExample: {
                        code: `const express = require('express');
const app = express();

// Enable plain text parsing middleware
app.use(express.text());

app.post('/log-logs', (req, res) => {
    // req.body is a string
    console.log(req.body); 
    res.send('Text logged successfully.');
});

app.listen(3000);`
                    },
                    explanations: [
                        `It targets requests with the text/plain content type header.`,
                        `It converts the incoming buffer stream directly into a standard JavaScript string.`,
                        `The resulting string populates req.body.`
                    ]
                }
            }, {
                title: 'express.raw()',
                definition: 'Parses incoming request payloads as a raw, unparsed binary Buffer.',
                example: {
                    codeExample: {
                        code: `const express = require('express');
const app = express();

// Enable raw buffer parsing middleware
app.use(express.raw({ type: 'application/octet-stream' }));

app.post('/upload-image', (req, res) => {
    // req.body is a Node.js Buffer
    if (Buffer.isBuffer(req.body)) {
        console.log(\`Received $\{req.body.length} bytes of raw data\`);
    }
    res.send('Binary data processed.');
});

app.listen(3000);`
                    },
                    explanations: [
                        `It looks for requests matching the specified type option (default is application/octet-stream).`,
                        `It loads the request body into memory without attempting text or object decoding.`,
                        `This is ideal for processing custom binary file formats or encrypted webhooks.`
                    ]
                }
            }, 
        ]
    }, {
        title: 'Third-Party Middleware',
        definitions: [
            `Express.js third-party middleware packages are external, npm-installed libraries that plug into the Express request-response cycle to extend your application's capabilities. `,
            `They sit between incoming HTTP requests and your final route handlers, modifying request and response objects or enforcing behaviors like security and validation.`
        ],
        lists: [
            {
                title: 'Helmet (Security Headers)',
                definition: 'A middleware library that secures Express.js applications by setting various HTTP headers to guard against common vulnerabilities like Cross-Site Scripting (XSS) and clickjacking.',
                example: {
                    syntax: {description: 'Installation', codeSyntax: `npm install helmet`, isDark: true},
                    codeExample: {
                        code: `const express = require('express');
const helmet = require('helmet');

const app = express();

// Enable Helmet globally
app.use(helmet());

app.get('/', (req, res) => {
    res.send('Secure headers are applied!');
});`
                    },
                    explanation: `When app.use(helmet()) is invoked, it automatically strips away the X-Powered-By header (preventing attackers from identifying that you are running Express) and configures restrictive headers like Content-Security-Policy and X-Frame-Options.`,
                }
            }, {
                title: 'CORS (Cross-Origin Resource Sharing)',
                definition: 'A mechanism that uses additional HTTP headers to tell browsers to give a web application running at one origin access to selected resources from a different origin.',
                example: {
                    syntax: {description: 'Installation', codeSyntax: `npm install cors`, isDark: true},
                    codeExample: {
                        code: `const express = require('express');
const cors = require('cors');

const app = express();

const corsOptions = {
    origin: 'https://trustedwebsite.com',
    optionsSuccessStatus: 200
};

// Restrict access to a specific domain
app.use(cors(corsOptions));

app.get('/data', (req, res) => {
    res.json({ message: 'This data is cross-origin safe.' });
});`
                    },
                    explanation: `By default, browsers block frontend applications (e.g., React apps) running on a different domain or port from making requests to your backend API. This middleware handles the intricate pre-flight options handshake and injects the proper access headers (Access-Control-Allow-Origin).`
                }
            }, {
                title: 'Morgan (HTTP Request Logger)',
                definition: 'An HTTP request logger middleware for Node.js that formats and prints network request details directly into your console or log files.',
                example: {
                    syntax: {description: 'Installation', codeSyntax: `npm install morgan`, isDark: true},
                    codeExample: {
                        code: `const express = require('express');
const morgan = require('morgan');

const app = express();

// Log requests using the pre-defined 'dev' format
app.use(morgan('dev'));

app.get('/', (req, res) => {
    res.send('Check your server console to see the log entry.');
});`
                    },
                    explanation: `Whenever a client hits an endpoint, Morgan automatically intercepts the request lifecycle and prints details such as the HTTP method, the URL path, the status code, and response time (e.g., GET / 200 4.123 ms) straight to your console terminal.`
                }
            }, {
                title: 'Cookie-Parser (Cookie Processing)',
                definition: 'A utility that parses the HTTP Cookie header string attached to incoming client requests and populates it into an easily readable object format.',
                example: {
                    syntax: {description: 'Installation', codeSyntax: `npm install cookie-parser`, isDark: true},
                    codeExample: {
                        code: `const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();

// Use cookie parser with a secret string for signed cookies
app.use(cookieParser('your_secret_key'));

app.get('/read-cookies', (req, res) => {
    // Access parsed cookies natively
    const userCookie = req.cookies.username;
    res.send(\`Welcome back, $\{userCookie}\`);
});`
                    },
                    explanation: `Incoming request cookies are raw, unformatted text fragments hidden in the request headers. This middleware processes that raw data stream and maps it onto req.cookies, letting you lookup data programmatically.`
                }
            }, {
                title: 'Multer (File Upload Handling)',
                definition: 'A middleware designed primarily for handling multipart/form-data, which is the standard encoding format used when users upload files via HTML forms.',
                example: {
                    syntax: {description: 'Installation', codeSyntax: `npm install multer`, isDark: true},
                    codeExample: {
                        code: `const express = require('express');
const multer  = require('multer');

const app = express();
const upload = multer({ dest: 'uploads/' }); // Files saved to 'uploads' directory

// Single file upload associated with the form field named 'avatar'
app.post('/profile', upload.single('avatar'), (req, res) => {
    // req.file contains file metadata details
    console.log(req.file);
    res.send('File successfully uploaded on the server!');
});`
                    },
                    explanation: `Native Express text body parsers cannot read multi-part multimedia payloads. Multer steps into the lifecycle to handle the raw binary stream, write the file data safely to your designated hard drive directory, and seamlessly append file statistics to req.file.`
                }
            }, {
                title: 'Express-Rate-Limit (Brute-Force Protection)',
                definition: 'A basic rate-limiting middleware for Express used to limit repeated requests to public APIs and endpoints, shielding endpoints from brute force and Denial-of-Service (DoS) attacks.',
                example: {
                    syntax: {description: 'Installation', codeSyntax: `npm install express-rate-limit`, isDark: true},
                    codeExample: {
                        code: `const express = require('express');
const rateLimit = require('express-rate-limit');

const app = express();

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes window duration
    max: 100, // Max 100 requests per IP address
    message: 'Too many requests from this IP, try again after 15 minutes.'
});

// Apply rate limiting exclusively to endpoints beginning with /api/
app.use('/api/', apiLimiter);`
                    },
                    explanation: `It tracks the network source IP address of all incoming connections. If a single IP goes over the threshold boundary configured (e.g., over 100 hits inside a 15-minute timeframe), it blocks subsequent requests and returns an HTTP status code 429 Too Many Requests.`
                }
            }, {
                title: 'Compression (Gzip Optimization)',
                definition: 'A performance-focused middleware that compresses response bodies using Gzip or Deflate algorithms before transmitting them over the web to client browsers.',
                example: {
                    syntax: {description: 'Installation', codeSyntax: `npm install compression`, isDark: true},
                    codeExample: {
                        code: `const express = require('express');
const compression = require('compression');

const app = express();

// Compress all responses globally
app.use(compression());

app.get('/large-data', (req, res) => {
    res.json({ data: 'A'.repeat(100000) }); // Massive response text data
});`
                    },
                    explanation: `It filters your outbound server payloads. When it identifies large JSON objects or HTML pages, it compresses them to a fraction of their original footprint. This significantly lowers network transit latency and optimizes overall page-load performance.`
                }
            }, 
        ]
    }
]
