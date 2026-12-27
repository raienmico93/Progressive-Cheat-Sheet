import { type Components } from "../../../../components/Documentation"
import output1 from "./image/output.png"
import output2 from "./image/output2.png"

export const ExjsPrint: Components[] = [
    {
        title: 'Overview',
        definitions: [
            `Now that you have completed the ExpressJS installation and setup, it’s time to build your first Express application.`,
            `In this tutorial, you will create a simple web server that displays a “Hello World!” message in the browser.`
        ]
    }, {
        title: 'Step by Step',
        lists: [
            {
                title: 'Step 1: Create the Application File',
                definition: 'Inside your `hello-world` project folder, create a new file named `index.js`.',
                example: {
                    codeExample: {
                        code: `var express = require('express');
var app = express();

app.get('/', function(req, res) {
   res.send("Hello world!");
});

app.listen(3000);`
                    },
                }
            }, {
                title: 'Step 2: Run the Application',
                definition: 'Open your terminal and run the following command:',
                example: {
                    codeExample: {isDark: true, code: `nodemon index.js`},
                    outputExample: {
                        description: 'You should see output similar to this:',
                        outputCode: `> node-js@1.0.0 dev
> nodemon index.js

[nodemon] 3.1.14
[nodemon] to restart at any time, enter \`rs\`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,mjs,cjs,json
[nodemon] starting \`node index.js\``
                    },
                    explanation: 'This starts the Express server.'
                }
            }, {
                title: 'Step 3: Test the Application',
                definition: 'Open your browser and visit: http://localhost:3000',
                example: {
                    description: 'You will see the following message displayed',
                    outputExample: {outputImage: output1}
                }
            }, {
                title: 'Step 4: Update the Response Message',
                definition: 'Now, modify the `index.js` file to display a different message.',
                examples: [
                    {
                        codeExample: {
                            code: `var express = require('express');
var app = express();

app.get('/', function(req, res) {
   res.send("Welcome to Express.js!");
});

app.listen(3000);`
                        },
                    }, {
                        codeExample: {
                            description: 'Save the file. Since you are using nodemon, the server automatically restarts whenever changes are detected.',
                            isDark: true,
                            code: `[nodemon] restarting due to changes...\n[nodemon] starting \`node index.js\``
                        }
                    }, {
                        description: 'Refresh the browser, and the updated message will appear',
                        outputExample: {outputImage: output2}
                    }
                ]
            }
        ]
    }, {
        title: 'Understanding the Code',
        lists: [
            {
                title: 'Importing Express',
                example: {
                    codeExample: {code: `var express = require('express');`},
                    explanation: 'This line imports the ExpressJS module into the application.'
                }
            }, {
                title: 'Creating the App',
                example: {
                    codeExample: {code: `var app = express();`},
                    explanation: 'The `express()` function creates an Express application instance and stores it in the `app` variable.'
                }
            }, {
                title: 'Defining a Route',
                example: {
                    syntax: {
                        codeSyntax: `app.get(route, callback)`,
                        explanations: [
                            `route → The URL path`,
                            <>callback → A function executed when the route is accessed The callback function receives two objects:<ul>
                                <li><strong>req</strong> - Represents the HTTP request</li>
                                <li><strong>res</strong> - Represents the HTTP response</li>
                            </ul></>
                        ]
                    },
                    codeExample: {code: `app.get('/', function(req, res) {\n   res.send("Hello world!");\n});`},
                    explanation: 'The `app.get()` method defines what should happen when a user sends a **GET request** to a specific route.'
                }
            }, {
                title: 'Sending a Response',
                example: {
                    codeExample: {code: `res.send("Hello world!");`},
                    explanations: [
                        'The `res.send()` method sends a response back to the client (browser).', 
                        'In this example, the server sends the text: Hello world!'
                    ]
                }
            }, {
                title: 'Starting the Server',
                example: {
                    syntax: {
                        codeSyntax: `app.listen(port, [host], [backlog], [callback])`,
                        explanations: [
                            <><strong>port</strong> Port number on which the server listens for requests</>,
                            <><strong>host</strong> Domain or hostname of the server</>,
                            <><strong>backlog</strong> Maximum number of pending connections</>,
                            <><strong>callback</strong> Function executed once the server starts</>
                        ]
                    },
                    codeExample: {code: `app.listen(3000);`},
                    explanation: '`app.listen()` method starts the server and makes it listen for incoming requests.'
                }
            }
        ]
    }
]
/*
# Summary

In this tutorial, you learned how to:

* Create a basic ExpressJS application
* Define routes using `app.get()`
* Send responses with `res.send()`
* Start a server using `app.listen()`
* Automatically restart the server using `nodemon`

You now have a working ExpressJS “Hello World” application.
*/