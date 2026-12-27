import { type Components } from "../../../../components/Documentation"

export const ExjsSetup: Components[] = [
    {
        title: 'Prerequisites',
        definitions: [
            `Before installing Express, you must install Node.js and npm (Node Package Manager) on your computer.`,
            `Node.js executes JavaScript code outside a browser. npm manages project dependencies.`
        ],
        example: {
            syntax: {
                isDark: true,
                description: 'Verification Example: Open your terminal and run these commands to verify your installation',
                codeSyntax: `node -v\nnpm -v`,
                explanations: [
                    `node -v displays the current installed version of Node.js.`,
                    `npm -v displays the current installed version of npm.`,
                    `If these commands return version numbers (e.g., v20.x.x), you are ready to proceed.`
                ]
            }
        }
    },
    {
        title: 'Project Initialization',
        definition: 'Every Express application requires a package.json file. This file tracks project metadata, configuration, and required packages.',
        example: {
            codeExample: {
                description: 'Create a new directory and initialize the project',
                isDark: true,
                code: `mkdir my-express-app\ncd my-express-app\nnpm init -y`
            },
            explanations: [
                <><strong>mkdir my-express-app</strong> creates a new folder for your project.</>,
                <><strong>cd my-express-app</strong> moves your terminal context into that folder.</>,
                <><strong>npm init -y</strong> generates a default package.json file automatically without asking configuration questions.</>
            ]
        }
    }, {
        title: 'Express Installation',
        definition: 'Installing Express downloads the framework files into a node_modules folder and adds it as a dependency in your package.json.',
        example: {
            description: 'Run this command in your project terminal',
            codeExample: {
                isDark: true,
                code: `npm install express`
            },
            explanations: [
                `npm install express fetches the latest stable version of Express from the npm registry.`,
                `It creates the node_modules directory where the actual source code lives.`,
                `It updates package.json under the "dependencies" key to ensure others can install the same package later.`
            ]
        }
    }, {
        title: 'Creating a Basic Server',
        definition: 'A basic server initializes Express, defines a single entry route, and starts listening for incoming HTTP requests on a specific port.',
        example: {
            codeExample: {
                description: 'Create a file named app.js and add the following code',
                code: `const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(PORT, () => {
  console.log(\`Server is running on http://localhost:$\{PORT}\`);
});`
            },
            explanations: [
                `require('express') imports the Express module into your script.`,
                `express() instantiates the application object.`,
                `app.get('/', ...) defines a route handler for the root URL (/) using the HTTP GET method.`,
                `req represents the HTTP request data; res represents the HTTP response object.res.send() sends a text response back to the client browser.`,
                `app.listen(PORT, ...) binds the application to port 3000 and starts accepting network traffic.`
            ]
        }
    }, {
        title: 'Running the Application',
        definition: 'Running the application executes the JavaScript file using the Node.js runtime environment.',
        example: {
            syntax: {
                description: 'Execute this command in your terminal',
                codeSyntax: `node app.js`,
                explanations: [
                    `This starts your web server locally.`,
                    `Your terminal will display: Server is running on http://localhost:3000.`,
                    `Open your browser and navigate to http://localhost:3000 to see "Hello World!".`,
                    `Press Ctrl + C in the terminal to stop the server.`
                ]
            }
        }
    }, {
        title: 'Development Workflow Optimization (Optional)',
        definition: 'nodemon is a developer tool that automatically restarts your node application when file changes are detected in the directory.',
        example: {
            codeExamples: [
                {description: 'Install nodemon as a development dependency and add a script to package.json', code: `npm install --save-dev nodemon`, isDark: true},
                {description: 'Update your package.json file', code: `"scripts": {\n  "start": "node app.js",\n  "dev": "nodemon app.js"\n}`},
                {description: 'Run the development server', code: `npm run dev`, isDark: true}
            ],
            explanations: [
                `--save-dev saves the package only for local development use (it won't deploy to production).`,
                `The "dev" script maps the npm run dev command to execute nodemon app.js.`,
                `You no longer need to manually stop and restart your server every time you edit your code.`
            ]
        }
    }
]
