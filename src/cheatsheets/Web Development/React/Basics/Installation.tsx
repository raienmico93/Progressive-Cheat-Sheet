import { type Components } from "../../../../components/Documentation"

export const ReactInstallation: Components[] = [
    {
        title: "How to Install React and Set up a new project",
        lists: [
            {
                title: 'Prerequisites (Before Installing React)',
                nestedDefinition: {
                    name: `Before starting, ensure you have the following installed:`,
                    list: [
                        {name: <span><strong>Node.js: </strong> to run development tools. 
                        This includes npm (Node Package Manager), which is essential for managing project dependencies. 
                        If not installed, download Node.js from the official site.</span>},
                        {name: <span><strong>Code Editor: </strong>A code editor like Visual Studio Code is highly recommended for development. </span>}
                    ]
                }
            }, {
                title: 'Verify Installation',
                example: {
                    outputExample: {
                        description: 'CMD',
                        outputCode: `node -v\nnpm -v`
                    }, explanations: [
                        <span><strong>node</strong> runs JavaScript outside the browser</span>,
                        <span><strong>npm</strong> (Node Package Manager) installs libraries</span>
                    ]
                }
            }
        ]
    }, {
        title: 'Step-by-Step Installation with Vite',
        definition: <span>Vite is a modern and faster build tool for React projects. Faster startup and builds.<br/></span>,
        lists: [
            {
            title: 'Step 1: Create new react application',
            definition: `Navigate to your desired project directory in the terminal and run the following command using npm create vite@latest:`,
            examples: [
                {
                    codeExamples: [
                        {
                            isDark: true,
                            description: 'Syntax',
                            code: `npm create vite@latest [your project name]`
                        },
                        {
                            isDark: true,
                            description: 'CMD',
                            code: `npm create vite@latest my-react-app -- --template react`
                        }, 
                    ],
                    explanation: `Commonly used in modern React projects and Uses a lighter setup than CRA`
                }, {
                    description: 'Enter y to proceed.',
                    codeExample: {
                        isDark: true,
                        description: 'CMD',
                        code: `Need to install the following packages:\ncreate-vite@9.0.3\nOk to proceed? (y) y`
                    }
                },
            ]
        }, {
            title: 'Step 2: Select One Framework',
            definition: <span>Select <strong>React</strong> Framework</span>,
            example: {
                codeExample: {
                    isDark: true, description: 'CMD',
                    code: `*  Select a framework:
|  > Vanilla
|    Vue
|    React
|    Preact
|    Lit
|    Svelte
|    Solid
|    Ember
|    Qwik
|    Angular
|    Marko
|    Others
—`
                }
            }
        }, {
            title: 'Step 3: Select One Variant',
            definition: `Select any variant that can you do`,
            example: {
                codeExample: {
                    isDark: true, description: 'CMD',
                    code: `*  Select a variant:
|  > TypeScript
|    TypeScript + React Compiler
|    JavaScript
|    JavaScript + React Compiler
|    RSC
|    React Router v7 ↗ https://reactrouter.com
|    TanStack Router ↗ https://tanstack.com/router
|    RedwoodSDK ↗ https://rwsdk.com
|    Vike ↗ https://vike.dev
—`
                }
            },
        }, {
            title: 'Step 4: Choose two options that if you want to install packages.',
            examples: [
                {
                    codeExample: {
                        isDark: true, description: 'CMD',
                        code: `*  Install with npm and start now?\n|  > Yes /   No\n—`
                    },
                    explanation: `Choose Yes, you can install packages with npm and start projects. `
                }, {
                    description: `Installation Completed`,
                    codeExample: {
                    isDark: true, description: 'CMD',
                    code: `added 154 packages, and audited 155 packages in 8s

33 packages are looking for funding
  run \`npm fund\` for details

found 0 vulnerabilities`
                },
                }
            ], 
        },  {
            title: 'Step 5: Move into the Project Folder',
            example: {
                codeExample: {
                    isDark: true, description: 'CMD',
                    code: `cd my-react-app`
                },
            },
        },  {
            title: 'Step 6: Start the React Development Server',
            definition: `Starts the local server. Opens the app in the browser (usually localhost:5173).`,
            examples: [
                {
                    codeExample: {
                        isDark: true, description: 'CMD',
                        code: `my-react-app>npm run dev`
                    },
                    explanation: `Automatically reloads when code changes.`
                }, {
                    description: 'It will result this',
                    codeExample: {
                        isDark: true, description: 'CMD',
                        code: `> cheatsheet@0.0.0 dev
> vite


  VITE v7.3.1  ready in 383 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help`
                }
            }
            ],
        },
        ]
    }, {
        title: `Installation with Vite using Template React (Recommended)`,
        examples: [
            {
                description: `Write -- --template react at the end`,
                codeExamples: [
                    {
                        isDark: true,
                        description: 'Syntax',
                        code: `npm create vite@latest [your project name] -- --template react`
                    },
                    {
                        isDark: true,
                        description: 'CMD',
                        code: `npm create vite@latest my-react-app -- --template react`
                    }, 
                ],
            }, {
                description: 'Press y and Press Enter to proceed.',
                codeExample: {
                    isDark: true,
                    description: 'CMD',
                    code: `Need to install the following packages:\ncreate-vite@9.0.3\nOk to proceed? (y) y`
                }
            },
        ]
    }
]