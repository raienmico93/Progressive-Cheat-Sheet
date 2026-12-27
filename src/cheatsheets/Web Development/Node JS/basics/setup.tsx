import { type Components } from "../../../../components/Documentation"

export const NJSSetup: Components[] = [
    {
        title: 'Overview',
        definitions: [
            'Node.js environment setup is the process of preparing your computer or an online platform so you can write, execute, and test Node.js programs.',
            'Node.js is a JavaScript runtime that runs outside the browser and uses the V8 engine.'
        ]
    }, {
        title: 'Requirements',
        definition: 'To run Node.js code, you typically need:',
        definitions: [
            `Node.js runtime`,
            `NPM (Node Package Manager)`,
            `A text editor or IDE`,
            `Terminal/Command Prompt`
        ]
    }, {
        title: 'Step by Step',
        definition: 'To get started with Node.js, you need to install the runtime environment on your machine. Here is a step-by-step guide to setting up Node.js on Windows, macOS, and Linux, followed by how to run your first script.',
        lists: [
            {
                title: 'Step 1: Install Node.js',
                definition: 'The best way to install Node.js is via the official installer or a package manager for Windows.',
                definitions: [
                    `Download the LTS (Long Term Support) installer from the official website: nodejs.org.`,
                    `Run the installer (node-vx.x.x-x64.msi).`,
                    `Follow the prompts (click "Next" and "Install"). Check the box that says "Add to PATH" if it is not already checked.`
                ]
            }, {
                title: 'Step 2: Verify Installation',
                definition: 'After installation, open your terminal (Command Prompt on Windows or Terminal on Mac/Linux) and type the following commands to check that Node and the Package Manager (npm) are installed correctly:',
                examples: [
                    {
                        description: 'Node version',
                        codeExample: {description: 'Command', code: 'PS C:\\Users\\user> node -v', isDark: true},
                        outputExample: {outputCode: 'v24.7.0'}
                    }, {
                        description: 'NPM version',
                        codeExample: {description: 'Command', code: 'PS C:\\Users\\user> npm -v', isDark: true},
                        outputExample: {outputCode: '11.5.1'}
                    }
                ]
            }, {
                title: 'Step 3: Project Folder Setup',
                definition: 'Creating a dedicated directory keeps your project files isolated and organized.',
                example: {
                    codeExample: {code: `mkdir my-node-project && cd my-node-project`, isDark: true},
                    explanations: [
                        `mkdir creates a new folder.`,
                        `&& runs the next command immediately.`,
                        `cd moves your terminal into that folder`
                    ]
                }
            }, {
                title: 'Step 4: Initialize the Project (npm init)',
                definition: `Creates the package.json file, which tracks your project's metadata, version, and external dependencies.`,
                example: {
                    codeExample: {code: `npm init -y`, isDark: true},
                    explanation: 'The -y flag auto-answers "yes" to all setup prompts, instantly generating a default package.json file without manual configuration.'
                }
            }, {
                title: 'Step 5: Dependency Installation',
                definition: 'Downloads required third-party libraries (e.g., Express, Mongoose) from the npm registry and adds them to package.json.',
                example: {
                    codeExample: {code: 'npm install express', isDark: true},
                    explanation: 'Installs web framework, environment variable, and database modeling tools, storing them locally in the node_modules folder and saving them as production dependencies.'
                }
            }
        ]
    }
]


/*
Step 3: Hello World (First Project)
Now that Node is installed, let's write and run a simple script.

Create a folder for your project (e.g., my-node-app) and open your terminal inside that folder.
Initialize a project (this creates a package.json file to track your dependencies):
bash

Copy code
npm init -y
Create a file named index.js and add the following code:
javascript

Copy code
console.log("Hello World! Node is setup successfully.");
Run the script using Node:
bash

Copy code
node index.js
You should see "Hello World! Node is setup successfully." printed in your terminal.
*/