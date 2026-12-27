import { type Components } from "../../../../components/Documentation"

import RoutingEx2 from "./image/routingex1.png";
import RoutingEx3 from "./image/routingex2.png";
import RoutingEx4 from "./image/routingex3.png";

export const ExjsRouting: Components[] = [
    {
        title: 'What is Routing',
        definition: 'Routing determines how an application responds to a client request to a particular endpoint (URI) and a specific HTTP request method.'
    }, {
        title: 'Basic Route Definition',
        definition: 'The simplest form of a route. It associates a URL path and an HTTP method with a callback function.',
        example: {
            codeExample: {code: `app.get('/', (req, res) => {\n    res.send('Hello World!');\n});`},
            explanation: 'When a user visits the home page (/) using a GET request, the server responds with "Hello World!".'
        }
    }, {
        title: 'Route Methods',
        definition: 'In Express.js, Route Methods are derived from HTTP verbs (GET, POST, PUT, DELETE, etc.) and are used to define how an application responds to a client request to a particular endpoint.',
        lists: [
            {
                title: 'GET',
                definition: 'Used to retrieve data from the server. It should not change the state of the database.',
                example: {
                    codeExample: {code: `app.get('/users', (req, res) => {\n    res.send('Fetching all users');\n});`},
                    explanation: 'When a user visits ://yourwebsite.com, the server triggers this function to send back a list of users.'
                }
            }, {
                title: 'POST',
                definition: 'Used to send/submit new data to the server, typically used to create a new resource (like a new user or a blog post).',
                example: {
                    codeExample: {code: `app.post('/users', (req, res) => {\n    res.send('User created successfully');\n});`},
                    explanation: 'This is used when a user fills out a "Sign Up" form. The data is sent in the request body to be saved in the database.'
                }
            }, {
                title: 'PUT',
                definition: 'Used to replace an existing resource entirely with new data.',
                example: {
                    codeExample: {code: `app.put('/users/:id', (req, res) => {\n  res.send(\`Updating user $\{req.params.id\} completely\`);\n});`},
                    explanation: 'If you want to update a user\'s entire profile (Name, Email, Bio), you use PUT. It typically requires a specific ID.'
                }
            }, {
                title: 'PATCH',
                definition: 'Used to partially update a resource.',
                example: {
                    codeExample: {code: `app.patch('/users/:id', (req, res) => {\n    res.send(\`Updating only specific fields for user $\{req.params.id}\`);\n});`},
                    explanation: 'Unlike PUT, you use PATCH if you only want to change one thing, like just the user\'s password.'
                }
            }, {
                title: 'DELETE',
                definition: 'Used to remove a specific resource from the server.',
                example: {
                    codeExample: {code: `app.delete('/users/:id', (req, res) => {\n    res.send(\`User $\{req.params.id} has been deleted\`);\n});`},
                    explanation: 'This removes the data associated with the provided ID from your database.'
                }
            }, {
                title: 'APP.ALL()',
                definition: 'A special Express method that matches any HTTP method (GET, POST, etc.) for a specific path.',
                example: {
                    codeExample: {code: `app.all('/secret', (req, res) => {\n    console.log('Accessing the secret section...');\n    res.send('This route responds to any method');\n});`},
                    explanation: 'Useful for applying middleware or security checks to a specific route regardless of how it is accessed.'
                }
            }, {
                title: 'APP.USE()',
                definition: 'Used primarily for middleware. It matches any request that starts with the specified path.',
                example: {
                    codeExample: {code: `app.use('/admin', (req, res, next) => {\n    console.log('Admin check performed');\n    next();\n});`},
                    explanation: 'It is not strictly a "route method" in the HTTP sense, but it is used to execute code (like authentication) before reaching the final route handler.'
                }
            }, 
        ]
    }, {
        title: 'Route Parameters',
        definitions: [
            `Route parameters are named URL segments used to capture values at specific positions in the URL. `,
            `Express automatically extracts these placeholders and populates them into the req.params JavaScript object as string values, using the parameter names as keys.`
        ],
        lists: [
            {
                title: 'Single Route Parameter',
                definition: 'A route path containing exactly one dynamic placeholder.',
                example: {
                    codeExample: {
                        code: `const express = require('express');
const app = express();

app.get('/users/:id', (req, res) => {
    const userId = req.params.id;
    res.send(\`Fetching data for user with ID: $\{userId}\`);
});`
                    },
                    outputExample: {outputCode: `Fetching data for user with ID: 42`},
                    explanation: 'The token :id acts as a wildcard. When a client hits /users/42, Express maps "42" to req.params.id.'
                }
            }, {
                title: 'Multiple Route Parameters',
                definition: 'A route path containing two or more independent dynamic segments to show hierarchical structure.',
                example: {
                    codeExample: {
                        code: `app.get('/users/:userId/books/:bookId', (req, res) => {
    const { userId, bookId } = req.params;
    res.json({
        message: \`User $\{userId} requested book $\{bookId}\`,
        params: req.params
    });
});`
                    },
                    outputExample: {outputImage: RoutingEx2},
                    explanation: 'The path uses :userId and :bookId. An HTTP request to /users/7/books/990 produces req.params as { userId: "7", bookId: "990" }.'
                }
            }, {
                title: 'Hyphenated Route Parameters',
                definition: 'Route parameters combined and separated by a literal hyphen character (-).',
                example: {
                    codeExample: {
                        code: `app.get('/flights/:from-:to', (req, res) => {
    const { from, to } = req.params;
    res.send(\`Flight itinerary from $\{from.toUpperCase()} to $\{to.toUpperCase()}\`);
});`
                    },
                    outputExample: {outputImage: RoutingEx3},
                    explanation: 'Express interprets the hyphen (-) literally. If a client visits /flights/pampanga-cebu, Express correctly splits the values into req.params.from ("PAMPANGA") and req.params.to ("CEBU").'
                }
            }, {
                title: 'Dot-Separated Route Parameters',
                definition: 'Route parameters combined and separated by a literal dot character (.), often used to parse files or formats.',
                example: {
                    codeExample: {
                        code: `app.get('/api/data/:filename.:extension', (req, res) => {
    const { filename, extension } = req.params;
    res.send(\`File: $\{filename}, Format: $\{extension}\`);
});`
                    },
                    outputExample: {outputImage: RoutingEx4},
                    explanation: 'Express treats the dot (.) literally. A request to /api/data/index.html maps "index" to req.params.filename and "html" to req.params.extension.'
                }
            }, {
                title: 'Route Parameters with Regular Expressions (Custom Matching)',
                definition: 'Enforcing exact data structures on a route parameter by appending a RegExp constraint in parentheses.',
                example: {
                    codeExample: {
                        code: `app.get('/users/:userId(\\d+)', (req, res) => {
    res.send(\`Valid numeric User ID: $\{req.params.userId}\`);
});`
                    },
                    explanation: 'The (\\d+) constraint guarantees this path only handles digits. A request to /users/123 executes this route handler, whereas a request to /users/abc bypasses it entirely.'
                }
            }
        ], 
    }, {
        title: 'Query Parameters',
        definitions: [
            'Express.js query parameters are optional key-value pairs appended to the end of a URL after a question mark (?).',
            'Unlike route parameters, which are part of the URL path itself, query parameters are primarily used for filtering, sorting, or paginating data without changing the endpoint path.'
        ],
        lists: [
            {
                title: 'Single Query Parameter',
                definition: 'Capturing one piece of data sent from the client using a single key-value pair.',
                example: {
                    syntax: {description: 'URL Example', codeSyntax: `http://localhost:3000/profile?name=John`},
                    codeExample: {
                        code: `app.get('/profile', (req, res) => {
    const name = req.query.name;          // "John"
    res.send(\`Hello, $\{name}!\`);
});`
                    },
                    explanation: 'Express automatically parses the URL and populates the req.query object with the key name and the value John.'
                }
            }, {
                title: 'Multiple Query Parameters',
                definition: 'Sending multiple options in a single request, separated by an ampersand (&).',
                example: {
                    syntax: {description: 'URL Example', codeSyntax: `http://localhost:3000/products?category=shoes&sort=price_asc`},
                    codeExample: {
                        code: `app.get('/products', (req, res) => {
    const { category, sort } = req.query; 
  
    // category = "shoes", sort = "price_asc"
    res.json({ category, sort });
});`
                    },
                    explanation: 'The ampersand acts as a delimiter, allowing you to pass several filters at once, which are then accessible as separate keys in req.query.'
                }
            }, {
                title: 'Combined Route and Query Parameters',
                definition: 'Using route parameters to identify a specific resource and query parameters to specify how to display it.',
                example: {
                    syntax: {description: 'URL Example', codeSyntax: `http://localhost:3000/users/123/posts?limit=10&page=2`},
                    codeExample: {
                        code: `app.get('/users/:userId/posts', (req, res) => {
    const userId = req.params.userId;     // "123"
    const { limit, page } = req.query;    // limit = "10", page = "2"
    res.send(\`User $\{userId} - Page $\{page} (Showing $\{limit} posts)\`);
});`
                    },
                    explanation: 'The :userId is a mandatory "placeholder" for the specific user. The limit and page are optional modifiers used to paginate that user\'s posts.'
                }
            }, {
                title: 'Array Query Parameters (Duplicate Keys)',
                definition: 'Passing multiple values for a single key to create an array.',
                example: {
                    syntax: {description: 'URL Example', codeSyntax: `http://localhost:3000/shoes?sizes=9&sizes=10&sizes=11`},
                    codeExample: {
                        code: `app.get('/shoes', (req, res) => {
  const sizesArray = req.query.sizes; 
  res.json({ selectedSizes: sizesArray });
});`
                    },
                    explanation: `When a key appears multiple times, Express automatically groups the values into a JavaScript array: ['9', '10', '11'].`
                }
            }, {
                title: 'Nested Object Query Parameters',
                definition: 'Sending structured, hierarchical data using bracket notation.',
                example: {
                    syntax: {description: 'URL Example', codeSyntax: `http://localhost:3000/users?filter[status]=active&filter[role]=admin`},
                    codeExample: {
                        code: `app.get('/users', (req, res) => {
  const filterObject = req.query.filter;
  res.json({ searchFilters: filterObject });
});`
                    },
                    explanation: `Square brackets format the query into a nested object. req.query.filter returns { status: 'active', role: 'admin' }.`
                }
            }, {
                title: 'Default Values and Type Casting',
                definition: 'Ensuring fallback options and converting standard string outputs into numbers.',
                example: {
                    syntax: {description: 'URL Example', codeSyntax: `http://localhost:3000/posts?page=2`},
                    codeExample: {
                        code: `app.get('/posts', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  res.send(\`Page: $\{page}, Limit: $\{limit}\`);
});`
                    },
                    explanation: 'Query values always enter Express as strings. parseInt() converts them to numbers, while the || operator sets fallback defaults if the parameter is omitted.'
                }
            }
        ]
    }
]

/*

*/