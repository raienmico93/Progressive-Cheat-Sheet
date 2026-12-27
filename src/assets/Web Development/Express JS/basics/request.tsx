import { type Components } from "../../../../components/Documentation"

import ReqEx1 from "./image/reqex1.png"
import ReqEx2 from "./image/reqex2.png"
import ReqEx3Input from "./image/reqex3input.png"
import ReqEx3Output from "./image/reqex3output.png"

export const ExjsRequest: Components[] = [
    {
        title: 'What is Request?',
        definitions: [
            `The Express.js Request Object (req) represents the incoming HTTP request from the client (e.g., browser or API consumer). `,
            `It contains crucial data such as query parameters, route variables, body payloads, headers, and cookies.`
        ],
    }, {
        title: 'Request Properties',
        lists: [
            {
                title: 'req.body', definition: 'An object containing key-value pairs of data submitted in the request body. ',
                example: {
                    codeExamples: [
                        {
                            description: 'public/index.html',
                            code: `<form action="/users" method="POST">
    <label for="username">Username: </label> 
    <input type="text" name="username" id="username" placeholder="Username"><br>
    <label for="email">Email: </label> 
    <input type="email" name="email" id="email" placeholder="Email"><br>
    <button type="submit">Submit</button>
</form>`
                        }, {
                            description: 'index.js',
                            code: `const express = require('express');\nconst app = express();\n\nconst path = require('path');

// Must include built-in parsing middleware first
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/users', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/users', (req, res) => {
    const { username, email } = req.body;
    res.send(\`Username: $\{username}<br>Email: $\{email}\`);
});\n\napp.listen(3000);`
                    }],
                    outputExamples: [{outputImage: ReqEx3Input}, {outputImage: ReqEx3Output}],
                    explanations: [
                        `By default, req.body is undefined.`,
                        `It populated only when you use standard body-parsing middleware like express.json() or express.urlencoded() to intercept and parse inbound payloads (such as JSON or form data).`
                    ]
                }
            }, {
                title: 'req.params', definition: 'An object containing properties mapped to the named route parameters specified in the endpoint path.',
                example: {
                    codeExample: {
                        code: `const express = require('express');
const app = express();

app.get('/products/:category/:id', (req, res) => {
    const { category, id } = req.params;
    res.json({ category, id });

    console.log(req.params.category);
    console.log(req.params.id);
});`
                    },
                    outputExamples: [{outputImage: ReqEx1}, {description: 'Console', outputCode: `electronics\n942`}],
                    explanations: [
                        `Express extracts values directly from the URL structure based on positions marked with a colon (:). `,
                        `In this case, req.params.category evaluates to "electronics" and req.params.id evaluates to "942".`
                    ]
                }
            }, {
                title: 'req.query', definition: 'An object containing a property for each query string parameter passed in the URL.',
                example: {
                    codeExample: {
                        code: `app.get('/search', (req, res) => {
    const { term, sort } = req.query;
    res.send(\`Searching for $\{term} sorted by $\{sort}\`);
});`
                    },
                    outputExample: {outputImage: ReqEx2},
                    explanations: [
                        `Express automatically parses everything following the ? character in a URL into a key-value object. `,
                        `Nested objects or arrays can also be natively parsed depending on your query parser configurations.`
                    ]
                }
            }, {
                title: 'req.method',
                definition: 'A string containing the HTTP method matching the incoming request.',
                example: {
                    codeExample: {
                        code: `app.use((req, res, next) => {
  console.log(\`Incoming method: $\{req.method}\`);
  next();
});`
                    },
                    explanations: [
                        `This property returns the uppercase HTTP verb used by the client (e.g., "GET", "POST", "PUT", "DELETE").`,
                        `It is highly useful in logging frameworks or global security middlewares.`
                    ]
                }
            },{
                title: 'req.headers',
                definition: 'An object representing the incoming HTTP request headers.',
                example: {
                    codeExample: {
                        code: `app.get('/dashboard', (req, res) => {
  const authHeader = req.headers['authorization'];
  const userAgent = req.get('user-agent'); 
  res.send(\`Token: $\{authHeader}\`);
});`
                    },
                    explanations: [
                        `Standard HTTP headers are lowercased by Node.js and made accessible via req.headers. `,
                        `Alternatively, you can use the helper method req.get('Header-Name') to fetch specific values in a case-insensitive manner.`
                    ]
                }
            },{
                title: 'req.cookies',
                definition: 'An object containing cookie data sent along by the client request. Requires installing and importing \'cookie-parser\' middleware',
                example: {
                    codeExample: {
                        code: `const cookieParser = require('cookie-parser');
app.use(cookieParser());

app.get('/profile', (req, res) => {
  const userSession = req.cookies.session_id;
  res.send(\`Current Session: $\{userSession}\`);
});`
                    },
                    explanations: [
                        `Without cookie-parser, this object defaults to undefined.`,
                        `When initialized, it unpacks the raw string header Cookie into a structured, easily navigable JavaScript object.`
                    ]
                }
            },{
                title: 'req.url & req.path',
                definition: 'req.url provides the full request path including query strings, while req.path provides strictly the path component.',
                example: {
                    codeExample: {
                        code: `// Request URL: http://localhost:3000/api/v1/users?active=true
app.get('/api/v1/users', (req, res) => {
  console.log(req.url);   // Output: "/api/v1/users?active=true"
  console.log(req.path);  // Output: "/api/v1/users"
  res.end();
});`
                    },
                    explanation: `Use req.path when your routing logic only needs to evaluate the specific resource location, isolated from any sorting, filtering, or routing configurations provided in the query string.`
                }
            },{
                title: 'req.ip',
                definition: 'A string containing the remote IP address where the request originated.',
                example: {
                    codeExample: {
                        code: `app.get('/check-ip', (req, res) => {
  res.send(\`Your IP address is: $\{req.ip}\`);
});`
                    },
                    explanation: `If your application operates behind a reverse proxy (like Nginx, Cloudflare, or Heroku), you must first configure app.enable('trust proxy') so that req.ip returns the upstream client IP rather than the local proxy network address.`
                }
            },{
                title: 'req.secure',
                definition: 'A boolean indicating if a TLS/SSL handshake connection was established for the request.',
                example: {
                    codeExample: {
                        code: `app.use((req, res, next) => {
  if (!req.secure) {
    return res.redirect(\`https://$\{req.headers.host}$\{req.url}\`);
  }
  next();
});`
                    },
                    explanations: [
                        `Returns true if the request is served over HTTPS, and false if served over HTTP. `,
                        `This check is useful for enforcing global secure-connection redirects on your production routes.`
                    ]
                }
            }, {
                title: 'req.originalUrl',
                definition: 'A string preserving the exact, full URL path initiated by the client, including any query parameters.',
                example: {
                    codeExample: {
                        code: `app.use('/admin', (req, res) => {
    console.log(\`Original URL requested: $\{req.originalUrl}\`); // /admin/settings?darkmode=true
    console.log(\`Current base path matched: $\{req.baseUrl}\`);   // /admin
    console.log(\`Relative path remaining: $\{req.path}\`);      // /settings
    res.sendStatus(200);
});`
                    },
                    explanation: `Unlike req.path (which can change if a request is rewritten or mounted onto a sub-router instance), req.originalUrl stays completely intact for logging and debugging purposes.`
                }
            },
        ]
    }, {
        title: 'Request Methods',
        lists: [
            {
                title: '',
                definition: '',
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
                title: '',
                definition: '',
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

/*

*/