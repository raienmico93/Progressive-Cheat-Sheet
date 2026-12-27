import { type Components } from "../../../../components/Documentation"

export const TCSSSetup: Components[] = [
    {
        title: '1. Tailwind CLI Method (Recommended for Production)',
        definition: `The Tailwind CLI is a standalone build tool. It scans your files for class names and compiles a minimized CSS file without needing a full JavaScript build setup (like Webpack or Vite).`,
        example: {
            description: 'Workflow',
            codeExamples: [
                {
                    description: 'Step 1: Install Tailwind CSS via npm', isDark: true, 
                    code: `npm install -D tailwindcss`
                }, {
                    description: 'Step 2: Create the Configuration File', isDark: true, 
                    code: `npx tailwindcss init`
                }, {
                    description: 'Step 3: Configure Template Paths (tailwind.config.js)',
                    code: `/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{html,js}"],
    theme: {
        extend: {},
    },
    plugins: [],
}`
                }, {
                    description: 'Step 4: Add Tailwind Directives to Main CSS (src/input.css)',
                    code: `@tailwind base;\n@tailwind components;\n@tailwind utilities;`
                }, {
                    description: 'Step 5: Run the CLI Build Process', isDark: true, 
                    code: `npx tailwindcss -i ./src/input.css -o ./dist/output.css --watch`
                }, {
                    description: 'Step 6: Link the Compiled File in HTML (src/index.html)',
                    code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="/dist/output.css" rel="stylesheet">
</head>
<body>
    <h1 class="text-3xl font-bold text-blue-600">Hello Tailwind!</h1>
</body>
</html>`
                }
            ],
            explanations: [
                <><strong>npm install -D</strong>: Installs Tailwind as a development dependency.</>,
                <><strong>content array</strong>: Tells Tailwind exactly which files to watch. It scans these files for classes like text-3xl and only generates the CSS you actually use.</>,
                <><strong>@tailwind directives</strong>: Placeholders injected into your source CSS file. The CLI replaces these with Tailwind's base resets, component layers, and utility classes.</>,
                <><strong>--watch flag</strong>: Keeps the terminal process alive. It automatically updates output.css every time you save a change in your HTML or JS files.</>
            ]
        }
    }, {
        title: '2. PostCSS Plugin Method',
        definition: 'This method integrates Tailwind into an existing PostCSS automation pipeline. It is ideal when using tools like Autoprefixer, Sass, or module bundlers (Webpack, Rollup).',
        example: {
            description: "Workflow",
            codeExamples: [
                {
                    description: 'Step 1: Install Dependencies', isDark: true, 
                    code: `npm install -D tailwindcss postcss autoprefixer`
                }, {
                    description: 'Step 2: Initialize Configuration Files', isDark: true, 
                    code: `npx tailwindcss init -p`
                }, {
                    description: 'Step 3: Verify PostCSS Config (postcss.config.js)',
                    code: `module.exports = {
    plugins: {
        tailwindcss: {},
        autoprefixer: {},
    },
}`
                }, {
                    description: 'Step 4: Configure Templates (tailwind.config.js)',
                    code: `module.exports = {
    content: ["./src/**/*.{html,js}"],
    theme: {
        extend: {},
    },
    plugins: [],
}`
                }, {
                    description: 'Step 5: Include Directives (src/index.css)',
                    code: `@tailwind base;\n@tailwind components;\n@tailwind utilities;`,
                    explanation: ''
                },
            ],
            explanations: [
                <><strong></strong>-p flag: Generates both tailwind.config.js and a default postcss.config.js file simultaneously.</>,
                <><strong></strong>autoprefixer: A plugin that parses your CSS and adds vendor prefixes (like -webkit- or -moz-) to ensure cross-browser compatibility.</>,
                <><strong></strong>PostCSS pipeline: Tailwind hooks directly into your bundler's build script (e.g., npm run dev or vite), compiling your styles seamlessly in the background.</>,
            ]
        }
    }, {
        title: '3. Play CDN Method (Prototyping Only)',
        definition: 'A script-based runtime compiler that lets you use Tailwind directly in the browser without any terminal installation or build steps. Never use this approach for production environments.',
        example: {
            codeExample: {
                code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- Load Tailwind CDN Script -->
    <script src="https://tailwindcss.com"></script>
    
    <!-- Inline Configuration (Optional) -->
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        brand: '#ff5733',
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-gray-100">
    <div class="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-lg space-y-4">
        <h2 class="text-2xl text-brand font-semibold">
            CDN Testing
        </h2>
        <p class="text-slate-500">
            Tailwind compiles this live in your browser window.
        </p>
    </div>
</body>
</html>`
            },
            explanation: [
                <><strong>{`<script src="...">`}</strong>: Downloads the Tailwind engine on page load.tailwind.</>,
                <><strong>config object</strong>: Allows you to customize themes or inject plugins directly inside a &lt;script&gt; tag.</>,
                <><strong>Runtime compilation</strong>: The script monitors the browser's Document Object Model (DOM). 
                When it detects a Tailwind class, it generates the style block on the fly. This slows down page performance, which is why it is strictly reserved for quick testing, teaching, or mockups.</>
            ]
        }
    }, {
        title: '4. Framework Integration Example (Vite + React)',
        definitions: [
            `Tailwind integrates natively with modern front-end frameworks. `,
            `This example demonstrates setup using Vite, one of the fastest web development build tools.`
        ],
        example: {
            codeExamples: [
                {
                    description: 'Step 1: Create Vite Project & Install Tailwind', isDark: true,
                    code: `npm create vite@latest my-project -- --template react\ncd my-project\nnpm install -D tailwindcss postcss autoprefixer\nnpx tailwindcss init -p`
                }, {
                    description: 'Step 2: Configure Vite Paths (tailwind.config.js)',
                    code: `/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {},
    },
    plugins: [],
}`
                }, {
                    description: 'Step 3: Add Directives to Global CSS (src/index.css)',
                    code: `@tailwind base;\n@tailwind components;\n@tailwind utilities;`
                }, {
                    description: 'Step 4: Run the Development Server',
                    code: `npm run dev`
                }
            ],
            explanations: [
                <><strong>src/**/*.{`{js,ts,jsx,tsx}`}</strong>: Extends the file scanner to watch React components (.jsx / .tsx) and TypeScript files.</>,
                <><strong>Framework Optimization</strong>: When you run npm run dev, Vite handles the module reloading. Tailwind processes changes near-instantaneously through the PostCSS plugin, providing a fast developer experience.</>
            ]
        }
    }, {
        title: 'Core Configuration Reference (tailwind.config.js)',
        definition: 'Understanding the key sections of your config file helps you control your design system.',
        example: {
            codeExample: {
                code: `module.exports = {
    // 1. Content: Where Tailwind looks for CSS class names
    content: ["./src/**/*.{html,js}"],
  
    // 2. Theme: Customize colors, fonts, spacing, breakpoints
    theme: {
        // Replaces Tailwind's default screen breakpoints completely
        screens: {
            sm: '480px',
            md: '768px',
            lg: '1024px',
        },
        extend: {
            // Safely ADDS values without overwriting the default theme
            colors: {
                primary: '#1e40af', 
                secondary: '#0f766e',
            },
            spacing: {
                '128': '32rem',
            }
        },
    },
  
    // 3. Plugins: Add third-party tools or custom base styles
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/typography'),
    ],
}`
            },
            explanations: [
                `If you are currently setting up a project, let me know which framework or tech stack you are using (e.g., Next.js, Angular, Vue, plain HTML) or if you want to configure dark mode or custom themes. `,
                `I can provide the exact configuration files for your environment.`
            ]
        },
    }
]

/*



*/