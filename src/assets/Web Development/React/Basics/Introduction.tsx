import { type Components } from "../../../../components/Documentation"

export const ReactIntro: Components[] = [
    {
        title: 'What is React?',
        definitions: [
            `React is a free and open-source front-end JavaScript library used for building modern, interactive, and dynamic user interfaces.`,
            `Developed with simplicity, flexibility, and performance in mind, React has become one of the most widely adopted technologies in web development.`,
            `React follows a component-based architecture, meaning applications are built using independent, reusable pieces of code called components.`,
            `Each component manages its own functionality and can be reused across different parts of an application, making development more efficient, maintainable, and scalable.`,
            `React can be used to develop everything from small single-page applications to large-scale enterprise solutions. `,
            `While the core library provides a minimal yet powerful foundation for building user interfaces, the vast React ecosystem offers numerous ready-made components, libraries, and tools for state management, routing, testing, and more.`,
            `This enables developers to create sophisticated web applications in significantly less time.`
        ]
    }, {
        title: 'History',
        definitions: [
            `React was created by Jordan Walke, a software engineer at Facebook, in 2011. The initial version (0.3.0) was released in May 2013, with the latest major releases continuing to advance the library.`,
            `React follows Semantic Versioning (semver), where major versions introduce breaking changes, minor versions add new features, and patch versions address bug fixes.`
        ]
    }, {
        title: 'Why Choose React?',
        definition: 'Despite the availability of various UI libraries, React remains highly popular for several compelling reasons:', 
        definitions: [
            <><strong>Component-Based Architecture</strong>: React applications are built using multiple independent components, each with its own logic. This reusability significantly reduces development time.</>,
            <><strong>Superior Performance</strong>: React employs a Virtual DOM that compares the previous state of components with the current state, updating only the necessary changes in the real DOM. 
            This approach is far more efficient than traditional web applications that re-render entire components.</>,
            <><strong>Flexibility</strong>: React imposes minimal restrictions, allowing developers and teams to establish their own conventions and implement solutions as they see fit.</>,
            <><strong>Easy Dynamic Application Development</strong>: React enables the creation of dynamic web applications with less code while delivering enhanced functionality.</>,
            <><strong>Mobile Development</strong>: Using React Native—an open-source UI framework derived from React—developers can create mobile applications for Android, iOS, macOS, Windows, and more.</>,
            <><strong>Simplified Debugging</strong>: React's unidirectional data flow makes it easier to trace errors and identify bugs within the application's structure.</>
        ]
    }, {
        title: 'Real-World Applications',
        definition: 'Many leading platforms rely on React for their user interfaces:',
        definitions: [
            <><strong>Facebook (Meta)</strong> - As React's birthplace, Facebook uses over 20,000 components in its codebase. The mobile app utilizes React Native for iOS and Android.</>,
            <><strong>Instagram</strong> - Built entirely with React, featuring geo-location services, hashtags, and Google Maps integration.</>,
            <><strong>Netflix</strong> - Adopted React in 2015 to improve startup speed, modularity, and runtime performance.</>,
            <><strong>Codecademy</strong> - Uses React for its battle-tested reliability, SEO compatibility, and flexibility.</>,
            <><strong>Reddit</strong> - Developed using React from the ground up.</>
        ]
    }
]