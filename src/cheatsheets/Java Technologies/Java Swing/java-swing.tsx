const contentProps = {
    name: "Java Swing", 
    color: "#c66"
}

import { lazy, Suspense } from 'react';
import { type Components } from "../../../components/Documentation";

const Topic = (topic: string, docList?: Components[]) => {
    const Content = lazy(() => import('../../../components/Content'));
    const NotFound = lazy(() => import('../../../components/NotFound'));

    return {
        topic: topic,
        get element() { return <Suspense fallback={<div>Loading...</div>}>
            {docList ? <Content title={this.topic} {...contentProps} docLists={docList}/> : <NotFound/>}
        </Suspense> }
    }
}

/*import { lazy, Suspense, useState, useEffect } from 'react';
import { type Components } from "../../../components/Documentation";

export function TopicComponent({ topic }: {topic: string}) {
    const Content = lazy(() => import('../../../components/Content'));
    const [data, setData] = useState<Components[]>([]);
    const [isLoading, setIsLoading] = useState(true);
  
    useEffect(() => {
        const loadHeavyUtils = async () => {
          try {
            const module = await import('./basics/intro');
            setData(module.topic);
          } catch (error) {
            console.error('Failed to load the utility module:', error);
            setData([{ title: 'Not Found' }]);
          } finally {
            setIsLoading(false);
          }
        };
        loadHeavyUtils();
    }, []);
  
    if (isLoading) return <div>Loading...</div>;
  
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <Content title={topic} {...contentProps} docLists={data} />
      </Suspense>
    );
}

const Topic = (topic: string) => {
    return {
        topic: topic,
        get element() { return <TopicComponent topic={topic}/> }
    }
}*/

export const JavaSwingTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", Intro)}, 
            {...Topic("Setup", Setup)},
        ]
    }, {
        chapterTitle: `Components`, topics: [
            {...Topic("JFrame", Setup)},         // Top-Level Containers
            {...Topic("JDialog", Setup)},
            {...Topic("JApplet", Setup)},
            {...Topic("JLabel", Setup)},         // Basic Interactive Components
            {...Topic("JButton", Setup)},
            {...Topic("JTextField", Setup)},
            {...Topic("JPasswordField", Setup)},
            {...Topic("JTextArea", Setup)},
            {...Topic("JCheckbox", Setup)},      // Selection Components
            {...Topic("JRadioButton and ButtonGroup", Setup)},
            {...Topic("JComboBox", Setup)},
            {...Topic("JList", Setup)},
            {...Topic("JToggleButton", Setup)},  // Toggle Components
            {...Topic("JProgressBar", Setup)},   // Display-oriented Components
            {...Topic("JSlider", Setup)},
            {...Topic("JSpinner", Setup)},
            {...Topic("JSeparator", Setup)},
        ]
    }, {
        chapterTitle: 'Event Driven', topics: [
            {...Topic("Event Handling", Setup)},
            {...Topic("Event Classes", Setup), subtopics: [
                {...Topic("ComponentEvent", Setup)},      // Component Events
                {...Topic("FocusEvent", Setup)},    
                {...Topic("WindowEvent", Setup)},    
                {...Topic("KeyEvent", Setup)},            // Input Events
                {...Topic("MouseEvent", Setup)},    
                {...Topic("MouseWheelEvent", Setup)},    
                {...Topic("ActionEvent", Setup)},         // Action and State Events
                {...Topic("ItemEvent", Setup)},
                {...Topic("ChangeEvent", Setup)},
                {...Topic("ListSelectionEvent", Setup)},  // Swing-Specific Events
                {...Topic("TreeSelectionEvent", Setup)},
                {...Topic("TableModelEvent", Setup)},
                {...Topic("DocumentEvent", Setup)},
                {...Topic("Custom Events", Setup)},
            ]},
            {...Topic("Event Listeners", Setup), subtopics: [
                {...Topic("MouseListener", Setup)},         // Low-Level Listeners
                {...Topic("MouseMotionListener", Setup)},    
                {...Topic("KeyListener", Setup)},    
                {...Topic("FocusListener", Setup)},
                {...Topic("ActionListener", Setup)},        // High-Level Listeners
                {...Topic("ItemListener", Setup)},    
                {...Topic("AdjustmentListener", Setup)},
                {...Topic("ListSelectionListener", Setup)}, // Swing-Specific Listeners
                {...Topic("TreeSelectionListener", Setup)},
                {...Topic("TableModelListener", Setup)},
                {...Topic("CaretListener", Setup)},
                {...Topic("Listener Implementation Styles", Setup)},
                {...Topic("Multi-Listener Management", Setup)},
            ]},
            {...Topic("Event Adapters", Setup), subtopics: [
                {...Topic("MouseAdapter", Setup)},
                {...Topic("KeyAdapter", Setup)},
                {...Topic("FocusAdapter", Setup)},
                {...Topic("WindowAdapter", Setup)},
                {...Topic("ComponentAdapter", Setup)},
            ]},
        ]
    }, {
        chapterTitle: `Layout Management`, topics: [
            {...Topic("LayoutManager Interface", Setup)}, 
            {...Topic("BorderLayout", Setup)}, 
            {...Topic("FlowLayout", Setup)}, 
            {...Topic("GridLayout", Setup)}, 
            {...Topic("GridBagLayout", Setup)}, 
            {...Topic("CardLayout", Setup)},
            {...Topic("BoxLayout", Setup)}, 
            {...Topic("SpringLayout", Setup)}, 
            {...Topic("GroupLayout", Setup)}, 
            {...Topic("Null Layout", Setup)}, 
            {...Topic("Nested Layouts", Setup)}, 
            {...Topic("Inset and Gaps", Setup)}, 
        ]
    }, 
]

import LayoutPage from "../../../components/Layout";
import { Intro } from './basics/intro';
import { Setup } from './basics/setup';

function Page (){return <LayoutPage topics={JavaSwingTopics} {...contentProps}/>}
export default Page