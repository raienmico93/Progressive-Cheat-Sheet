import { type Components } from "../../../../components/Documentation"

export const ReactAppStructure: Components[] = [
    {
        title: 'React Application Structure', definitions: [
            `A well-organized React application structure is crucial for maintainability, scalability, and collaboration. While there is no single “correct” structure, the following guidelines and common patterns are widely adopted in the React community.`,
            `Below is a typical structure for a React project (using Create React App or Vite as a base). We'll examine each part and discuss best practices.`
        ], example: {
            codeExample: {
                code: `my-app/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── assets/
│       └── images/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Button.module.css
│   │   │   │   └── index.js
│   │   │   └── ...
│   │   ├── features/
│   │   │   ├── Auth/
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   ├── RegisterForm.jsx
│   │   │   │   └── authSlice.js
│   │   │   └── Dashboard/
│   │   │       ├── Dashboard.jsx
│   │   │       ├── dashboardApi.js
│   │   │       └── ...
│   │   └── layouts/
│   │       ├── MainLayout.jsx
│   │       └── ...
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useFetch.js
│   │   └── ...
│   ├── utils/
│   │   ├── formatDate.js
│   │   ├── apiClient.js
│   │   └── constants.js
│   ├── styles/
│   │   ├── global.css
│   │   ├── variables.css
│   │   └── mixins.scss
│   ├── App.jsx
│   ├── index.jsx
│   └── ...
├── .env
├── .gitignore
├── package.json
├── vite.config.js / craco.config.js / webpack.config.js
└── README.md`
            }
        }, lists: [
            {
                title: 'Source Directory (`src/`)',
                definition: 'All application source code lives inside `src/`. This is where you write React components, hooks, utilities, and styles. Build tools (like Vite or Create React App) treat `src` as the root for module resolution.', sublists: [
                    {header: 'Best practices', definitions: [
                        `Keep \`src\` clean and logical.`,`Avoid placing non‑source files (like configs) here unless necessary.`,`Use subdirectories to group related code.`
                    ]}
                ]
            }, {
                title:'Public / Static Assets (`public/`)',definition:'The `public/` folder contains static files that are served as‑is without processing by the bundler. They are copied directly to the build output.',definitions:[
                    '`index.html` – the HTML template where the React app is mounted (usually contains `<div id="root"></div>`).','`favicon.ico`, `manifest.json`, `robots.txt`, etc.',
                    'Static assets like images, fonts, or other files that don’t need to be imported in JS. You can reference them with absolute paths: `<img src="/assets/images/logo.png" />`.'
                ], sublists: [
                    {header:'When to use `public` vs `src/assets`', definitions:[
                        'Use `public` for files that must keep their exact filename and path (e.g., `favicon.ico`, `og-image.png`) or that are referenced dynamically.',
                        'Use `src/assets` (or a similar folder inside `src`) for assets that you import in JavaScript/JSX. Imported assets get hashed and optimized by the bundler.'
                    ]}
                ]
            },{
                title:'Entry Point',definition:'The entry point is the first JavaScript file that runs when the application loads. It is typically `src/index.js` or `src/index.jsx`. It:',definitions:[
                    `Imports global styles and polyfills.`,`Renders the root React component into the DOM.`,`Often wraps the app with providers (Redux, Router, Theme, etc.).`
                ],example:{
                    codeExample:{
                        description:"index.jsx",code:`import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import App from './App';
import store from './store';
import './styles/global.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <Provider store={store}>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </Provider>
    </React.StrictMode>
);`
                    }
                }
            },{
                title:'Root Component',definition:'The root component (`App.jsx` or `App.tsx`) is the top‑level component of your React tree. It usually handles:',definitions:[
                    'Application routing (using React Router).',
                    'Global layout components (header, footer, sidebar).',
                    'Theme providers or context providers that wrap the entire app.',
                    'Lazy loading of route‑level components.'
                ],example:{
                    codeExample:{code:`import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layouts/MainLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';

function App() {
    return (
        <MainLayout>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
            </Routes>
        </MainLayout>
    );
}
export default App;`}
                }
            },{
                title:"Component Directories",definition:"Components are the building blocks of a React app. Organizing them well is key to scalability. Two popular approaches:",sublists:[
                    {header:"a. By Type / Function",definitions:[
                        "`components/common/` – reusable presentational components (buttons, inputs, cards).",
                        "`components/layouts/` – layout components (headers, sidebars, footers).",
                        "`components/features/` or `features/` – feature‑specific components (often containing both UI and logic)."
                    ]},{header:"b. By Feature (Modular)",definitions:['Each feature gets its own folder containing all related files: components, hooks, styles, API calls, and even Redux slices.'], example:{
                        codeExample:{code:`src/
└── features/
    ├── auth/
    │   ├── components/
    │   │   ├── LoginForm.jsx
    │   │   └── SignupForm.jsx
    │   ├── hooks/
    │   │   └── useAuth.js
    │   ├── authSlice.js
    │   └── index.js
    └── dashboard/
        ├── components/
        │   └── DashboardChart.jsx
        ├── DashboardPage.jsx
        ├── dashboardApi.js
        └── index.js`},
                    }}
                ]
            },{
                title:"Utility Modules",definition:'Utility functions (helpers) are pure functions that can be reused across the app. Place them in `src/utils/` or `src/helpers/`. Examples:',definitions:[
                    '`formatDate.js`','`validators.js`','`apiClient.js` (a wrapper around `fetch` or `axios`)','`constants.js` (app‑wide constants)','`localStorage.js`'
                ],example:{description:'Use named exports for easy tree‑shaking',
                    codeExample:{description:'utils/formatDate.js',code:`export function formatDate(date, locale = 'en-US') { ... }\nexport function timeAgo(date) { ... }`}
                }
            },{
                title:'Styling Organization',definition:'Styling can be organized in different ways depending on the chosen approach: CSS Modules, styled‑components, Tailwind, SCSS, etc. A common structure:',definitions:[
                    <>`src/styles/` – global styles, variables, mixins.<ul>
                        <li>`global.css` – resets, base element styles.</li>
                        <li>`variables.css` – CSS custom properties (colors, spacing).</li>
                        <li>`mixins.scss` – if using SCSS.</li>
                    </ul></>,<>Component‑level styles:<ul>
                        <li>Co‑located with the component using CSS Modules (`Button.module.css`).</li>
                        <li>Or in a separate `styles` folder if using plain CSS.</li>
                    </ul></>,
                    '**Recommended:** Keep component styles close to the component. Use CSS Modules or styled‑components to avoid class name collisions and improve maintainability.'
                ],example:{
                    description:'Example with CSS Modules', codeExamples:[
                        {code:`Button/\n├── Button.jsx\n├── Button.module.css\n└── index.js`},
                        {description:'In `Button.jsx`',code:`import styles from './Button.module.css';\nconst Button = ({ children }) => <button className={styles.button}>{children}</button>;`}
                    ]
                }
            },{
                title:'Configuration Files',definition:'Configuration files live in the project root (not inside `src`).',definitions:[
                    '**`package.json`** – dependencies, scripts, project metadata.',
                    '**`.env`** files – environment variables (`.env`, `.env.local`, `.env.production`). React apps require variables to be prefixed with `REACT_APP_` (CRA) or `VITE_` (Vite).',
                    '**`vite.config.js` / `webpack.config.js` / `craco.config.js`** – bundler customisations (plugins, aliases, proxy).',
                    '**`.eslintrc.js` / `.prettierrc`** – linting and formatting rules.',
                    '**`.gitignore`** – lists files/folders not to be committed.',
                    '**`tsconfig.json`** – TypeScript configuration (if using TS).',
                    '**`tailwind.config.js`** – Tailwind CSS configuration.'
                ]
            },{
                title:'Dependency Management',definition:'Dependencies are managed via `package.json` and a lock file (`package-lock.json` or `yarn.lock`). Key points:',definitions:[
                    <>Dependencies vs DevDependencies:<ul>
                        <li>`dependencies`: libraries required at runtime (React, React Router, Axios).</li>
                        <li>`devDependencies`: build tools, testing libraries, linters (Vite, Jest, ESLint).</li>
                    </ul></>,
                    '**Scripts**: define `start`, `build`, `test`, `lint` etc.',
                    '**Versioning**: Use semantic versioning. Lock files ensure consistent installs.',
                    '**Regular updates**: Keep dependencies up to date to receive security patches and new features.'
                ],example:{
                    codeExample:{
                        description:'Example `package.json` snippet',code:`{
    "name": "my-app",
    "version": "1.0.0",
    "dependencies": {
        "react": "^18.2.0",
        "react-dom": "^18.2.0",
        "react-router-dom": "^6.14.0"
    },
    "devDependencies": {
        "vite": "^4.4.0",
        "eslint": "^8.45.0",
        "prettier": "^3.0.0"
    },
    "scripts": {
        "dev": "vite",
        "build": "vite build",
        "preview": "vite preview",
        "lint": "eslint src --ext .js,.jsx"
    }
}`
                    }
                }
            },
        ]
    },{
        title:'Summary',definitions:[
            `A well‑structured React application promotes clarity and reduces technical debt. `,
            `Start simple and let the structure evolve with the project’s size. `,
            `Consistency is more important than following a strict dogma – choose conventions that suit your team and stick to them.`,
            `The key is to separate concerns, keep components small and reusable, and make it easy for developers to find what they need.`
        ]
    }
]
