const contentProps = {
    name: "Flutter",
    color: "#5af"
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

export const FlutterTopics = [
    {
        chapterTitle: 'Flutter Basics', topics: [
            {...Topic('What is Flutter?', Intro)},
            {...Topic('Installation & Setup', Intro)},
            {...Topic('Environment Setup (Android Studio/VSCode)', Intro)},
            {...Topic('Creating Your First Application', Intro)},
            {...Topic('Flutter Architecture Overview', Intro)},
            {...Topic('Dart Fundamentals', Intro), subtopics: [
                {...Topic('Variables & Data Types', Intro)},
                {...Topic('Control Flow', Intro)},
                {...Topic('Functions & Methods', Intro)},
                {...Topic('Classes & Objects', Intro)},
                {...Topic('Inheritance & Polymorphism', Intro)},
                {...Topic('Async/Await & Futures', Intro)},
                {...Topic('Collections (Lists, Maps, Sets)', Intro)},
                {...Topic('Null Safety', Intro)},
                {...Topic('Extension Methods', Intro)},
                {...Topic('Generics', Intro)},
            ]},
            {...Topic('Project Structure & Organization', Intro)},
        ]
    }, {
        chapterTitle: 'Widget Fundamentals', topics: [
            {...Topic('Introduction to Widgets', Intro)},
            {...Topic('Stateless Widget', Intro)},
            {...Topic('Stateful Widget', Intro)},
            {...Topic('Widget Tree & Element Tree', Intro)},
            {...Topic('BuildContext Explained', Intro)},
            {...Topic('Widget Lifecycle', Intro)},
            {...Topic('Widget Keys & Their Use Cases', Intro)},
            {...Topic('App Structure', Intro), subtopics: [
                {...Topic('MaterialApp', Intro)},
                {...Topic('Scaffold', Intro)},
                {...Topic('AppBar', Intro)},
                {...Topic('BottomNavigationBar', Intro)},
                {...Topic('Drawer', Intro)},
            ]},
            {...Topic('Single-Child Layouts', Intro), subtopics: [
                {...Topic('Container', Intro)},
                {...Topic('Padding', Intro)},
                {...Topic('Center', Intro)},
                {...Topic('SizedBox', Intro)},
                {...Topic('SafeArea', Intro)},
                {...Topic('AspectRatio', Intro)},
                {...Topic('FittedBox', Intro)},
                {...Topic('ConstrainedBox', Intro)},
                {...Topic('FractionallySizedBox', Intro)},
                {...Topic('Align', Intro)},
            ]},
            {...Topic('Multi-Child Layouts', Intro), subtopics: [
                {...Topic('Row', Intro)},
                {...Topic('Column', Intro)},
                {...Topic('Stack', Intro)},
                {...Topic('Wrap', Intro)},
                {...Topic('Flow', Intro)},
                {...Topic('Table', Intro)},
                {...Topic('ListView & GridView Basics', Intro)},
            ]},
            {...Topic('Scrollable Layouts', Intro), subtopics: [
                {...Topic('ListView (Builder, Separated)', Intro)},
                {...Topic('GridView (Builder, Count, Extent)', Intro)},
                {...Topic('SingleChildScrollView', Intro)},
                {...Topic('PageView', Intro)},
                {...Topic('CustomScrollView & Slivers', Intro)},
                {...Topic('ScrollController & ScrollBehavior', Intro)},
            ]},
            {...Topic('Text Widget & Styling', Intro)},
            {...Topic('Icon & IconButton', Intro)},
            {...Topic('Image & Asset Management', Intro)},
            {...Topic('Buttons (Elevated, Text, Outlined)', Intro)},
        ]
    }, {
        chapterTitle: 'Material Components', topics: [
            {...Topic('Actions and Buttons', Intro), subtopics: [
                {...Topic('Floating Action Button (FAB)', Intro)},
                {...Topic('Segmented Button', Intro)},
                {...Topic('Icon Button', Intro)},
                {...Topic('Elevated Button', Intro)},
                {...Topic('Text Button', Intro)},
                {...Topic('Outlined Button', Intro)},
                {...Topic('Dropdown Button', Intro)},
                {...Topic('PopupMenuButton', Intro)},
            ]},
            {...Topic('Navigation', Intro), subtopics: [
                {...Topic('Navigation Bar', Intro)},
                {...Topic('Navigation Rail', Intro)},
                {...Topic('Navigation Drawer', Intro)},
                {...Topic('AppBar & SliverAppBar', Intro)},
                {...Topic('Tabs & TabBar', Intro)},
                {...Topic('Bottom Navigation Bar', Intro)},
            ]},
            {...Topic('Communication and Feedback', Intro), subtopics: [
                {...Topic('Snackbar', Intro)},
                {...Topic('Tooltip', Intro)},
                {...Topic('Progress Indicator (Linear & Circular)', Intro)},
                {...Topic('Badge', Intro)},
                {...Topic('AlertDialog', Intro)},
                {...Topic('SimpleDialog', Intro)},
            ]},
            {...Topic('Selection and Inputs', Intro), subtopics: [
                {...Topic('TextField & TextFormField', Intro)},
                {...Topic('Checkbox & CheckboxListTile', Intro)},
                {...Topic('Radio & RadioListTile', Intro)},
                {...Topic('Switch & SwitchListTile', Intro)},
                {...Topic('Slider & RangeSlider', Intro)},
                {...Topic('Chips (Action, Choice, Filter, Input)', Intro)},
                {...Topic('DatePicker', Intro)},
                {...Topic('TimePicker', Intro)},
                {...Topic('DropdownButtonFormField', Intro)},
                {...Topic('Autocomplete', Intro)},
            ]},
            {...Topic('Containment', Intro), subtopics: [
                {...Topic('Card', Intro)},
                {...Topic('ListTile & ListView', Intro)},
                {...Topic('Dialog & AlertDialog', Intro)},
                {...Topic('Divider', Intro)},
                {...Topic('Bottom Sheets (Modal & Persistent)', Intro)},
                {...Topic('ExpansionPanel', Intro)},
                {...Topic('Stepper', Intro)},
            ]},
            {...Topic('Data Visualization', Intro), subtopics: [
                {...Topic('DataTable', Intro)},
                {...Topic('PaginatedDataTable', Intro)},
            ]},
        ]
    }, {
        chapterTitle: 'Material Theming & Styling', topics: [
            {...Topic('ThemeData & Theming Overview', Intro)},
            {...Topic('ColorScheme', Intro)},
            {...Topic('Typography & TextTheme', Intro)},
            {...Topic('Dark & Light Theme Implementation', Intro)},
            {...Topic('Custom Fonts (Google Fonts)', Intro)},
            {...Topic('Theme Extensions', Intro)},
            {...Topic('Material 3 Adoption', Intro)},
            {...Topic('Dynamic Theming', Intro)},
            {...Topic('Responsive Design & Adaptive UI', Intro)},
            {...Topic('MediaQuery & LayoutBuilder', Intro)},
        ]
    }, {
        chapterTitle: 'Interactivity & Gestures', topics: [
            {...Topic('Gestures Fundamentals', Intro)},
            {...Topic('GestureDetector Overview', Intro)},
            {...Topic('InkWell & InkResponse', Intro)},
            {...Topic('Listener Widget', Intro)},
            {...Topic('MouseRegion & Hover Effects', Intro)},
            {...Topic('Tap Gestures (Tap, Double Tap, Long Press)', Intro)},
            {...Topic('Drag Gestures', Intro)},
            {...Topic('Pan Gestures', Intro)},
            {...Topic('Scale & Pinch Gestures', Intro)},
            {...Topic('Custom Gesture Recognizers', Intro)},
            {...Topic('GestureArena & Conflict Resolution', Intro)},
        ]
    }, {
        chapterTitle: 'Navigation and Routing', topics: [
            {...Topic('Navigator 1.0 (Push & Pop)', Intro)},
            {...Topic('Passing Data Between Screens', Intro)},
            {...Topic('Returning Data from Screens', Intro)},
            {...Topic('Named Routes & Route Generation', Intro)},
            {...Topic('Navigator 2.0 (Router & RouteInformationParser)', Intro)},
            {...Topic('Deep Linking & URL Routing', Intro)},
            {...Topic('Transition Animations (PageRouteBuilder)', Intro)},
            {...Topic('Bottom Navigation with Router', Intro)},
            {...Topic('Nested Navigation', Intro)},
            {...Topic('WillPopScope & Back Button Handling', Intro)},
        ]
    }, {
        chapterTitle: 'State Management', topics: [
            {...Topic('Understanding State Management', Intro)},
            {...Topic('Declarative UI Paradigm', Intro)},
            {...Topic('Ephemeral vs. App State', Intro)},
            {...Topic('setState() Method', Intro)},
            {...Topic('InheritedWidget', Intro)},
            {...Topic('InheritedModel', Intro)},
            {...Topic('ValueNotifier & ValueListenableBuilder', Intro)},
            {...Topic('ChangeNotifier & ListenableBuilder', Intro)},
            {...Topic('Provider Package', Intro), subtopics: [
                {...Topic('ChangeNotifierProvider', Intro)},
                {...Topic('Consumer & Selector', Intro)},
                {...Topic('ProxyProvider', Intro)},
                {...Topic('MultiProvider', Intro)},
            ]},
            {...Topic('Riverpod', Intro), subtopics: [
                {...Topic('Provider & StateProvider', Intro)},
                {...Topic('FutureProvider & StreamProvider', Intro)},
                {...Topic('NotifierProvider', Intro)},
                {...Topic('Ref & Family Modifiers', Intro)},
            ]},
            {...Topic('Bloc/Cubit Pattern', Intro), subtopics: [
                {...Topic('Cubit (Simple State)', Intro)},
                {...Topic('Bloc (Event-Driven)', Intro)},
                {...Topic('BlocProvider & BlocBuilder', Intro)},
                {...Topic('BlocListener & BlocConsumer', Intro)},
                {...Topic('Hydrated Bloc', Intro)},
            ]},
            {...Topic('GetX', Intro)},
            {...Topic('MobX', Intro)},
            {...Topic('Redux (Flutter Redux)', Intro)},
            {...Topic('State Management Comparison', Intro)},
        ]
    }, {
        chapterTitle: 'Networking & APIs', topics: [
            {...Topic('HTTP Requests (http Package)', Intro)},
            {...Topic('Dio Package (Advanced HTTP)', Intro)},
            {...Topic('REST API Integration', Intro)},
            {...Topic('JSON Serialization (json_serializable)', Intro)},
            {...Topic('Error Handling & Retry Logic', Intro)},
            {...Topic('API Interceptors & Logging', Intro)},
            {...Topic('GraphQL Integration (graphql_flutter)', Intro)},
            {...Topic('WebSocket Communication', Intro)},
            {...Topic('Mock APIs & Testing', Intro)},
        ]
    }, {
        chapterTitle: 'Local Storage & Databases', topics: [
            {...Topic('SharedPreferences (Key-Value)', Intro)},
            {...Topic('File Storage (path_provider)', Intro)},
            {...Topic('SQLite with sqflite', Intro)},
            {...Topic('Drift (Moor) ORM', Intro)},
            {...Topic('Hive Database', Intro)},
            {...Topic('ObjectBox Database', Intro)},
            {...Topic('Isar Database', Intro)},
            {...Topic('Firebase Firestore', Intro)},
            {...Topic('Secure Storage (Flutter Secure Storage)', Intro)},
        ]
    }, {
        chapterTitle: 'Forms & Validation', topics: [
            {...Topic('Form & FormField Widgets', Intro)},
            {...Topic('TextFormField & Validation', Intro)},
            {...Topic('Custom Form Validators', Intro)},
            {...Topic('FormState & Form Validation', Intro)},
            {...Topic('AutovalidateMode', Intro)},
            {...Topic('Custom Form Fields', Intro)},
            {...Topic('Form Submission & Reset', Intro)},
            {...Topic('Real-time Validation', Intro)},
        ]
    }, {
        chapterTitle: 'Animations', topics: [
            {...Topic('Animation Fundamentals', Intro)},
            {...Topic('Implicit Animations (AnimatedContainer, AnimatedOpacity)', Intro)},
            {...Topic('Explicit Animations (AnimationController)', Intro)},
            {...Topic('Tween & Curve Animations', Intro)},
            {...Topic('AnimatedBuilder & AnimatedWidget', Intro)},
            {...Topic('Hero Animations', Intro)},
            {...Topic('Staggered Animations', Intro)},
            {...Topic('Physics Simulations (Spring, Friction)', Intro)},
            {...Topic('Lottie Animations', Intro)},
            {...Topic('CustomPainter & Canvas Animations', Intro)},
        ]
    }, {
        chapterTitle: 'Internationalization (i18n)', topics: [
            {...Topic('Localization Setup (intl Package)', Intro)},
            {...Topic('ARB Files & Code Generation', Intro)},
            {...Topic('Locale Resolution & Fallback', Intro)},
            {...Topic('Pluralization & Gender', Intro)},
            {...Topic('Date & Number Formatting', Intro)},
            {...Topic('RTL (Right-to-Left) Support', Intro)},
            {...Topic('Dynamic Language Switching', Intro)},
        ]
    }, {
        chapterTitle: 'Accessibility', topics: [
            {...Topic('Semantics & SemanticsWidget', Intro)},
            {...Topic('Accessibility Features (TalkBack, VoiceOver)', Intro)},
            {...Topic('Labels & Hints for Screen Readers', Intro)},
            {...Topic('Focus & Keyboard Navigation', Intro)},
            {...Topic('Color Contrast & Large Text', Intro)},
            {...Topic('A11Y Automation Testing', Intro)},
        ]
    }, {
        chapterTitle: 'Testing', topics: [
            {...Topic('Unit Testing (test Package)', Intro)},
            {...Topic('Widget Testing (flutter_test)', Intro)},
            {...Topic('Integration Testing (flutter_driver)', Intro)},
            {...Topic('Golden Tests (Golden File Comparison)', Intro)},
            {...Topic('Mocking Dependencies (Mockito)', Intro)},
            {...Topic('Test Coverage & CI/CD', Intro)},
            {...Topic('Bloc Test', Intro)},
        ]
    }, {
        chapterTitle: 'Performance Optimization', topics: [
            {...Topic('Widget Rebuild Optimization', Intro)},
            {...Topic('const & final Keywords', Intro)},
            {...Topic('ListView.builder vs ListView', Intro)},
            {...Topic('RepaintBoundary & Performance Overlay', Intro)},
            {...Topic('Image & Asset Optimization', Intro)},
            {...Topic('Animation Performance', Intro)},
            {...Topic('Memory Management', Intro)},
            {...Topic('Code Splitting & Lazy Loading', Intro)},
            {...Topic('Flutter Performance Tools (DevTools)', Intro)},
        ]
    }, {
        chapterTitle: 'Platform Integration', topics: [
            {...Topic('Platform Channels (MethodChannel)', Intro)},
            {...Topic('EventChannel for Streaming', Intro)},
            {...Topic('Platform Views (AndroidView, UiKitView)', Intro)},
            {...Topic('Native Code Integration', Intro)},
            {...Topic('Camera & Media Picker', Intro)},
            {...Topic('Location & Geolocation', Intro)},
            {...Topic('Device Permissions', Intro)},
            {...Topic('Push Notifications (Firebase)', Intro)},
        ]
    }, {
        chapterTitle: 'Firebase Integration', topics: [
            {...Topic('Firebase Setup & Configuration', Intro)},
            {...Topic('Firebase Authentication', Intro)},
            {...Topic('Firebase Firestore (NoSQL Database)', Intro)},
            {...Topic('Firebase Storage', Intro)},
            {...Topic('Firebase Cloud Messaging (Push Notifications)', Intro)},
            {...Topic('Firebase Analytics', Intro)},
            {...Topic('Firebase Crashlytics', Intro)},
            {...Topic('Firebase Remote Config', Intro)},
        ]
    }, {
        chapterTitle: 'Advanced Patterns & Architecture', topics: [
            {...Topic('Clean Architecture (Domain, Data, Presentation)', Intro)},
            {...Topic('MVVM Pattern in Flutter', Intro)},
            {...Topic('Repository Pattern', Intro)},
            {...Topic('Dependency Injection (get_it, injectable)', Intro)},
            {...Topic('Service Locator Pattern', Intro)},
            {...Topic('Feature-First Project Structure', Intro)},
            {...Topic('Domain-Driven Design (DDD) in Flutter', Intro)},
        ]
    }, {
        chapterTitle: 'Deployment & CI/CD', topics: [
            {...Topic('Android Build & Signing', Intro)},
            {...Topic('iOS Build & Signing', Intro)},
            {...Topic('App Store & Play Store Deployment', Intro)},
            {...Topic('Environment Variables (Flavor Configuration)', Intro)},
            {...Topic('CI/CD with GitHub Actions', Intro)},
            {...Topic('CI/CD with Codemagic', Intro)},
            {...Topic('Firebase App Distribution', Intro)},
            {...Topic('Sentry & Error Monitoring', Intro)},
        ]
    }, {
        chapterTitle: 'Additional Advanced Topics', topics: [
            {...Topic('Web Support (Flutter Web)', Intro)},
            {...Topic('Desktop Support (Windows, macOS, Linux)', Intro)},
            {...Topic('Flutter Embedding & Engine', Intro)},
            {...Topic('Custom Painter & Canvas', Intro)},
            {...Topic('Isolates & Concurrency', Intro)},
            {...Topic('Streams & StreamBuilder', Intro)},
            {...Topic('Flutter DevTools & Profiling', Intro)},
            {...Topic('Code Generation (Build Runner)', Intro)},
            {...Topic('Flutter Hooks', Intro)},
            {...Topic('Flutter WebView', Intro)},
        ]
    }
]

import LayoutPage from "../../../components/Layout";
import { Intro } from "./Basics/Intro";

function Page (){return <LayoutPage topics={FlutterTopics} {...contentProps}/>}
export default Page