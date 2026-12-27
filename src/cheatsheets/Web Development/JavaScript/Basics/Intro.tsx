import { type Components } from "../../../../components/Documentation"

export const JSIntro: Components[] = [
    {
        title: 'What is JavaScript?',
        definitions: [
            `JavaScript is a high-level, dynamic, lightweight, and interpreted programming language that conforms to the ECMAScript specification and its primarily used to create interactive and dynamic web pages.`,
            `It enables developers to build applications that can respond to user actions, manipulate web content in real time, and enhance the overall user experience.`,
            `As a versatile language, JavaScript supports both client-side and server-side development.`,
            `It is dynamically typed, meaning developers do not need to explicitly define variable data types.`,
            `JavaScript also provides a rich set of built-in objects, functions, operators, and control structures that simplify application development.`,
            `JavaScript was originally created to make web pages more interactive. Today, it powers websites, web applications, mobile applications, desktop applications, and even servers.`
        ]
    }, {
        title: 'Key Characteristics',
        definitions: [
            <><strong>Single-threaded</strong>: JavaScript executes operations in a single call stack, though modern features like Web Workers allow for multithreading in specific scenarios.</>,
            <><strong>Dynamically typed</strong>: Variables do not require explicit type declarations; types are determined at runtime.</>,
            <><strong>Just-in-time (JIT) compiled</strong>: Modern JavaScript engines compile code during execution for optimal performance.</>,
            <><strong>Event-driven</strong>: JavaScript responds to user actions and system events asynchronously.</>,
            <><strong>Multi-paradigm</strong>: Supports procedural, object-oriented, and functional programming styles.</>,
            <><strong>Prototype-based inheritance</strong>: Objects can inherit directly from other objects without class-based hierarchies.</>
        ]
    }, {
        title: 'Commom Uses',
        definitions: [
            `JavaScript powers interactive websites, web applications, server-side applications, mobile apps, games, and IoT devices. `,
            `It is the language of the web, enabling dynamic content, responsive user interfaces, and complex client-side and server-side functionality.`
        ]
    }, {
        title: 'History of JavaScript',
        lists: [
            {
                title: 'Origins',
                definitions: [
                    <>JavaScript was created in 1995 by <strong>Brendan Eich</strong>, a computer scientist at Netscape Communications Corporation. </>,
                    <>Initially called <strong>Mocha</strong>, the language was quickly renamed to <strong>LiveScript</strong> before settling on <strong>JavaScript</strong> —a strategic marketing decision leveraging Java's popularity, despite the two languages being fundamentally different.</>
                ]
            }, {
                title: 'Milestones',
                table: {
                    equalWidth: true,
                    td: [
                        ['1995', 'JavaScript first appeared in Netscape Navigator 2.0.'],
                        ['1997', 'The European Computer Manufacturers Association (ECMA) standardized JavaScript as ECMAScript (ECMA-262).'],
                        ['2005', 'Ajax revolutionized web development by enabling asynchronous data loading.'],
                        ['2008', 'V8 engine (Chrome\'s JavaScript engine) dramatically improved performance.'],
                        ['2009', <><strong>Node.js</strong> emerged, enabling server-side JavaScript development.</>],
                        ['2015', <><strong>ES6 (ECMAScript 2015)</strong> introduced major features: classes, modules, promises, arrow functions, and destructuring.</>],
                        ['2016-present', 'Annual ECMAScript updates brought continuous improvements.'],
                    ]
                }
            }, {
                title: 'Current Version',
                definition: 'ECMAScript 2025 (ES16) is the latest version as of 2025, continuing JavaScript\'s evolution with new features and optimizations.'
            }
        ]
    }, {
        title: 'JavaScript as Client-Side',
        definitions: [
            `Client-side JavaScript runs in the user's browser and is embedded directly in HTML documents or linked via external files. `,
            `It is the foundation of interactive web experiences.`
        ],
        lists: [
            {
                title: 'How It Works',
                definitions: [
                    'The browser\'s JavaScript engine interprets and executes client-side code when a webpage loads.', 
                    'Scripts can be placed in the `<head>` or `<body>` section, though placing them at the end of the `<body>` often improves perceived loading performance.'
                ]
            }, {
                title: 'Common Applications',
                definitions: [
                    `Form validation`,
                    `Dynamic content updates`,
                    `User interaction handling (clicks, hovers, gestures)`,
                    `Animations and visual effects`,
                    `DOM manipulation`,
                    `Local storage management`,
                    `Client-side routing in Single Page Applications (SPAs)`
                ]
            }, {
                title: 'Popular Frameworks and Libraries',
                table: {
                    equalWidth: true, th: ['Framework/Library', 'Type', 'Primary Use'],
                    td: [
                        ['React', 'Library', 'SPAs, UIs'],
                        ['Vue.js', 'Framework', 'Progressive UIs'],
                        ['Angular', 'Framework', 'Enterprise apps'],
                        ['Svelte', 'Framework', 'Lightweight apps'],
                        ['jQuery', 'Library', 'Legacy DOM manipulation'],
                    ]
                }
            }
        ]
    }, {
        title: 'JavaScript as Server-Side',
        definition: <>Since 2009, JavaScript has extended beyond the browser to server-side development, thanks to <strong>Node.js</strong>.</>,
        lists: [
            {
                title: 'Node.js',
                definitions: [
                    `Node.js is a cross-platform JavaScript runtime built on Chrome's V8 engine. It enables developers to use JavaScript for backend development, creating scalable network applications.`,
                    <>Key Features<ul>
                        <li><strong>Event-driven, non-blocking I/O</strong>: Handles multiple concurrent connections efficiently.</li>
                        <li><strong>npm ecosystem</strong>: The largest package registry with millions of reusable packages.</li>
                        <li><strong>Unified language</strong>: Use JavaScript for both frontend and backend development.</li>
                        <li><strong>Real-time applications</strong>: Ideal for chat apps, live updates, and collaborative tools.</li>
                    </ul></>,
                    <>Common Uses<ul>
                        <li>RESTful and GraphQL APIs</li>
                        <li>Real-time applications (WebSockets)</li>
                        <li>Microservices architecture</li>
                        <li>Command-line tools</li>
                        <li>Build tools and task runners</li>
                        <li>Internet of Things (IoT) applications</li>
                    </ul></>
                ]
            }, {
                title: 'Popular Backend Frameworks',
                definitions: [
                    <><strong>Express.js</strong>: Minimal and flexible Node.js framework</>,
                    <><strong>NestJS</strong>: Progressive Node.js framework (similar to Angular)</>,
                    <><strong>Fastify</strong>: High-performance web framework</>,
                    <><strong>Koa.js</strong>: Modern web framework by Express creators</>,
                    <><strong>Next.js</strong>: Full-stack React framework</>
                ]
            }
        ]
    }, {
        title: 'Advantages of JavaScript',
        definitions: [
            <><strong>Ubiquity</strong>: Supported by all modern browsers; no plugin required.</>,
            <><strong>Reduced server load</strong>: Client-side validation minimizes unnecessary server requests.</>,
            <><strong>Immediate feedback</strong>: Instant response to user actions without page reloads.</>,
            <><strong>Rich interfaces</strong>: Drag-and-drop components, sliders, and dynamic content.</>,
            <><strong>Interoperability</strong>: Works seamlessly with HTML and CSS.</>,
            <><strong>Large ecosystem</strong>: Extensive libraries, frameworks, and tools.</>,
            <><strong>Full-stack development</strong>: Single language for client and server.</>,
            <><strong>Community support</strong>: Massive community-driven resources and documentation.</>,
            <><strong>Career opportunities</strong>: High demand in the job market.</>
        ]
    }, {
        title: 'Limitations of JavaScript',
        definitions: [
            <><strong>Security</strong>: Client-side code is visible to users; sensitive logic should remain server-side.</>,
            <><strong>Browser inconsistency</strong>: Slight differences in implementation across browsers (though largely resolved).</>,
            <><strong>Single-threaded</strong>: Requires asynchronous patterns and Web Workers for parallelism.</>,
            <><strong>No file system access</strong>: Browser security restrictions limit file operations.</>,
            <><strong>SEO challenges</strong>: Dynamic content requires proper configuration for search engines.</>
        ]
    }
]

/*

**Note**: These limitations apply primarily to client-side JavaScript. Node.js addresses several of these constraints in server-side contexts.

## Imperative vs. Declarative Programming in JavaScript

### Imperative JavaScript

Focuses on *how* to achieve a result through explicit step-by-step instructions.

```javascript
// Imperative approach
let numbers = [1, 2, 3, 4, 5];
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}
console.log(sum);
```

### Declarative JavaScript

Focuses on *what* the desired outcome should be, abstracting the implementation details.

```javascript
// Declarative approach
const numbers = [1, 2, 3, 4, 5];
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log(sum);
```

Modern JavaScript supports both paradigms, allowing developers to choose the most appropriate approach for each situation.

## Development Tools

### Code Editors

- **Visual Studio Code**: Highly popular, free, with extensive extensions.
- **WebStorm**: Full-featured IDE (paid).
- **Sublime Text**: Lightweight and fast.
- **Atom**: GitHub's open-source editor (discontinued but still usable).

### Browser Developer Tools

All modern browsers include developer tools for debugging, profiling, and analyzing JavaScript performance:

- Chrome DevTools
- Firefox Developer Tools
- Safari Web Inspector
- Microsoft Edge DevTools

### Build Tools

- **Webpack**: Module bundler
- **Vite**: Next-generation frontend build tool
- **Rollup**: Module bundler for libraries
- **Parcel**: Zero-configuration bundler

### Version Control

- **Git**: Distributed version control system
- **GitHub/GitLab/Bitbucket**: Cloud-based repositories

## JavaScript Today

JavaScript has evolved from a simple client-side scripting language into a powerful, versatile platform for virtually any type of software development.

### Modern JavaScript Ecosystem

- **TypeScript**: Superset of JavaScript adding static typing
- **Progressive Web Apps (PWAs)**: Native-like web applications
- **Serverless functions**: Cloud-based JavaScript execution
- **Edge computing**: JavaScript running on edge servers
- **Machine learning**: TensorFlow.js for browser-based ML
- **Mobile development**: React Native, Ionic

### Why Learn JavaScript?

JavaScript remains one of the most sought-after programming skills. Its versatility, vast ecosystem, and continuous evolution make it an excellent choice for both beginners and experienced developers looking to build modern applications.

JavaScript's journey from a simple browser scripting language to a full-stack development powerhouse demonstrates its adaptability and enduring relevance in the ever-changing technology landscape.
*/