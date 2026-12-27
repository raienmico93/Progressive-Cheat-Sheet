import type { Components } from "../../../../components/Documentation";

export const Intro: Components[] = [
    {
        title: 'What is Java Swing?', definitions: [
            <><strong>Java Swing</strong> is a powerful GUI (Graphical User Interface) toolkit that is part of the Java Foundation Classes (JFC).</>,
            'It was developed as an enhancement to the Abstract Window Toolkit (AWT) and provides a richer set of components for building desktop applications. ',
            'Swing is built on top of AWT and maintains compatibility with it while offering more flexible, customizable, and feature-rich GUI controls.',
            'Unlike AWT components, which rely heavily on native operating system resources, most Swing components are implemented entirely in Java.',
            'This makes Swing highly portable and capable of providing a consistent user experience across different platforms.'
        ]
    }, {
        title: 'Swing Architecture', definitions: [
            <>Swing follows a <strong>modified Model-View-Controller (MVC)</strong> architecture that separates application data from its visual representation and user interaction logic.</>,
            'This design improves maintainability, scalability, and customization.'
        ]
    }, {
        title: 'Components of MVC', lists: [
            {title: 'Model', definitions: ['Stores and manages the component\'s data.', 'Represents the application\'s state independently of the user interface.'],}, 
            {title: 'View', definitions: ['Responsible for displaying the data to the user.', 'Defines the visual appearance of the component.'],}, 
            {title: 'Controller', definitions: ['Handles user interactions such as mouse clicks, keyboard input, and events.', 'Updates the model and refreshes the view when necessary.'],},
            {definition: `In Swing, the Model is maintained separately, while the View and Controller are combined into a UI delegate.
This approach enables Swing's famous **pluggable look-and-feel architecture**, allowing the appearance of applications to change without affecting the underlying functionality.`}
        ]
    }, {
        title: 'Design Goals of Swing', definition: 'The Swing framework was designed with the following objectives:', definitions: [
            <><strong>Cross-Platform Compatibility</strong> – Provide a single API that works consistently across operating systems.</>,
            <><strong>Pluggable Look and Feel</strong> – Allow applications to adopt different visual styles without changing business logic.</>,
            <><strong>Model-Driven Design</strong> – Separate data management from presentation.</>,
            <><strong>JavaBeans Integration</strong> – Support IDEs, GUI builders, and rapid application development tools.</>,
            <><strong>Extensibility and Reusability</strong> – Enable developers to create custom components and reusable user interface elements.</>,
        ]
    }, {
        title: 'Key Features of Swing', nestedDefinitions: [
            {name: <strong>1. Lightweight Components</strong>, list: [
                {name: 'Most Swing components are written entirely in Java and do not depend on native operating system widgets.'},
                {name: 'This ensures platform independence and consistent behavior across environments.'}
            ]},{name: <strong>2. Rich Set of GUI Controls</strong>, list: [
                {name: <>Swing provides a comprehensive collection of user interface components, including:<ul>
                    <li>Buttons (`JButton`)</li><li>Labels (`JLabel`)</li>
                    <li>Text Fields (`JTextField`)</li><li>Tables (`JTable`)</li>
                    <li>Trees (`JTree`)</li><li>Lists (`JList`)</li>
                    <li>Tabbed Panes (`JTabbedPane`)</li><li>Menus (`JMenu`)</li>
                    <li>Sliders (`JSlider`)</li><li>Progress Bars (`JProgressBar`)</li>
                </ul></>},
                {name: 'These advanced controls enable developers to build sophisticated desktop applications efficiently.'}
            ]},{name: <strong>3. Highly Customizable</strong>, list: [
                {name: 'Swing components support extensive customization through custom renderers, UI delegates, borders, colors, fonts, and event handling mechanisms.'},
                {name: 'Developers can easily modify both appearance and behavior.'}
            ]},{name: <strong>4. Pluggable Look and Feel (PLAF)</strong>, list: [
                {name: 'One of Swing\'s most important features is its ability to switch between different visual themes at runtime.'},
                {name: <>Developers can choose among:<ul>
                    <li>Cross-Platform (Metal)</li><li>Nimbus</li><li>System Look and Feel</li><li>Third-party themes such as FlatLaf and DarkLaf</li>
                </ul></>},
                {name: 'This flexibility allows applications to maintain a modern appearance while preserving the same functionality.'}
            ]},{name: <strong>5. Event-Driven Programming</strong>, list: [
                {name: 'Swing uses a robust event-handling model where components generate events and listeners respond to them.'},
                {name: 'This approach simplifies user interaction management and improves application responsiveness.'}
            ]},
        ]
    }, {
        title: 'Swing in Modern Java Development',
        definitions: [
            'Although newer technologies such as JavaFX and web-based frameworks are widely used for modern user interfaces, Swing remains an important part of Java SE and continues to be supported by the Java platform.',
            'Many enterprise systems, development tools, and legacy desktop applications still rely on Swing due to its stability, maturity, and extensive component library.',
            <>Swing is particularly suitable for:<ul>
                <li>Desktop management systems</li><li>Educational projects</li><li>Internal business applications</li><li>IDEs and development tools</li><li>Legacy application maintenance and modernization</li>
            </ul></>
        ]
    }
]

/*
## Conclusion

Java Swing is a mature, feature-rich, and platform-independent GUI framework that simplifies desktop application development. 
Its modified MVC architecture, extensive component library, customizable appearance, and pluggable look-and-feel support make it a reliable choice for building desktop applications. 
Despite the emergence of newer UI technologies, Swing continues to be relevant for maintaining existing applications and developing lightweight Java desktop solutions.
This version modernizes the language, corrects grammar, updates the architecture explanation, and reflects the current status of Swing in Java through 2026.

*/